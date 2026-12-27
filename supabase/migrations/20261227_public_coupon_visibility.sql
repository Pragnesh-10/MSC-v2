-- Public/private visibility for event coupon codes.
-- Existing coupons stay private until an organizer explicitly publishes them.
alter table public.event_promotions
  add column if not exists public_visible boolean not null default false;

comment on column public.event_promotions.public_visible is
  'When true, an active eligible coupon may be listed on the public event registration page. Private coupons remain manually redeemable.';

create index if not exists event_promotions_public_listing_idx
  on public.event_promotions(event_id, active, public_visible, starts_at, ends_at)
  where promotion_type = 'coupon';

notify pgrst, 'reload schema';
