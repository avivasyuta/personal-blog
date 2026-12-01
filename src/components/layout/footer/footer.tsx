import { dictionaries } from '@/src/i18n/dictionaries';
import type { Locale } from '@/src/i18n/locales';

export function Footer({ locale }: { locale: Locale }) {
  const year = new Date().getFullYear();

  return (
    <footer className="pb-26 pt-6 w-full md:py-6 border-t border-border">
      <div className="flex items-center justify-center gap-1">
        <p className="text-text-secondary text-sm flex items-center">
          © &nbsp;
          {year} | {dictionaries[locale].site.footer}
        </p>
      </div>
    </footer>
  );
}
