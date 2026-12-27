import React from 'react';
import type { Metadata } from 'next';
import NotFoundClient from '@/components/NotFoundClient';

export const metadata: Metadata = {
  title: 'Page Not Found (404)',
  description:
    'The page you are looking for could not be found on the Microsoft Student Community SRM University-AP portal.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return <NotFoundClient />;
}
