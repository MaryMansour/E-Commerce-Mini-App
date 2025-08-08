'use client';

import { useRouter as useNextRouter } from 'next/navigation';
import { usePathname, useSearchParams } from 'next/navigation';
import { useLocale } from 'next-intl';

export function useRouter() {
  const router = useNextRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const locale = useLocale();

  return {
    push: (href: string) => router.push(`/${locale}${href}`),
    back: () => router.back(),
    pathname,
    searchParams,
  };
}