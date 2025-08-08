import { notFound } from 'next/navigation';
import { getRequestConfig } from 'next-intl/server';

const locales = ['en', 'ar'];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default getRequestConfig(async function ({ locale }): Promise<{ messages: any; }> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  if (!locales.includes(locale as any)) notFound();

  return {
    messages: (await import(`../messages/${locale}.json`)).default,
  };
});