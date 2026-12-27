import { NextResponse } from 'next/server';
import { getAdminClient } from '@/lib/supabase/admin';
import { checkRateLimit, getClientIP } from '@/lib/ratelimit';
import { enforcePayloadSize, isPayloadTooLargeError, isValidUUID, isValidEmail } from '@/lib/security';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  try {
    const rawBody = await enforcePayloadSize(req, 8 * 1024);
    let body: Record<string, unknown>;
    try {
      body = JSON.parse(rawBody);
    } catch {
      return NextResponse.json({ error: 'Invalid request body.' }, { status: 400, headers: { 'Cache-Control': 'no-store' } });
    }

    if (!isValidUUID(body.event_id as string)) {
      return NextResponse.json({ error: 'Invalid event identifier.' }, { status: 400, headers: { 'Cache-Control': 'no-store' } });
    }

    const clientIp = getClientIP(req.headers);
    const limit = await checkRateLimit(`promotion_list_${clientIp}`, 'register');
    if (!limit.success) {
      return NextResponse.json({ error: 'Too many promotion checks. Please wait and retry.' }, { status: 429, headers: { 'Cache-Control': 'no-store' } });
    }

    const supabase = getAdminClient();
    const { data: event, error: eventError } = await supabase
      .from('events').select('id, form_requirements').eq('id', body.event_id).maybeSingle();
    if (eventError) throw eventError;
    if (!event) return NextResponse.json({ error: 'Event not found.' }, { status: 404, headers: { 'Cache-Control': 'no-store' } });

    const baseAmount = Number(event.form_requirements?.registration_fee);
    if (!Number.isSafeInteger(baseAmount) || baseAmount <= 0) {
      return NextResponse.json({ error: 'This event does not have a valid paid ticket price.' }, { status: 409, headers: { 'Cache-Control': 'no-store' } });
    }

    const email = typeof body.lead_email === 'string' && isValidEmail(body.lead_email.trim())
      ? body.lead_email.trim().toLowerCase()
      : null;

    // The empty-code preview resolves the current early-bird offer. It does not
    // expose coupon records or bypass the same server-side eligibility checks.
    const { data: earlyBird, error: earlyBirdError } = await supabase.rpc('preview_event_promotion', {
      p_event_id: body.event_id,
      p_registration_id: null,
      p_coupon_code: '',
      p_base_amount: baseAmount,
      p_lead_email: email,
    });
    if (earlyBirdError) throw earlyBirdError;

    const { data: publicCoupons, error: couponsError } = await supabase
      .from('event_promotions')
      .select('code, discount_type, discount_value, min_order_amount')
      .eq('event_id', body.event_id)
      .eq('promotion_type', 'coupon')
      .eq('active', true)
      .eq('public_visible', true)
      .order('created_at', { ascending: false })
      .limit(50);
    if (couponsError) throw couponsError;

    const checkedCoupons = await Promise.all((publicCoupons || []).map(async (coupon) => {
      const { data, error } = await supabase.rpc('preview_event_promotion', {
        p_event_id: body.event_id,
        p_registration_id: null,
        p_coupon_code: coupon.code,
        p_base_amount: baseAmount,
        p_lead_email: email,
      });
      if (error) throw error;
      if (!data?.success) return null;
      return {
        code: coupon.code,
        discount_type: coupon.discount_type,
        discount_value: coupon.discount_value,
        min_order_amount: coupon.min_order_amount,
        discount_amount: data.discount_amount,
        final_amount: data.final_amount,
      };
    }));

    const earlyBirdQuote = earlyBird?.success && earlyBird.promotion?.type === 'early_bird'
      ? earlyBird
      : null;

    return NextResponse.json({
      success: true,
      early_bird: earlyBirdQuote,
      promotions: checkedCoupons.filter(Boolean),
    }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    if (isPayloadTooLargeError(error)) {
      return NextResponse.json({ error: 'Request body is too large.' }, { status: 413, headers: { 'Cache-Control': 'no-store' } });
    }
    console.error('[Available promotions error]:', error);
    return NextResponse.json({ error: 'Unable to load available offers right now.' }, { status: 500, headers: { 'Cache-Control': 'no-store' } });
  }
}
