import { FiGithub, FiInstagram, FiLinkedin } from 'react-icons/fi';
import { cn } from '@/src/lib/utils';
import { dictionaries } from '@/src/i18n/dictionaries';
import type { Locale } from '@/src/i18n/locales';

const links = [
  {
    href: 'https://www.linkedin.com/in/avivasyuta',
    key: 'linkedin',
    icon: <FiLinkedin size={18} />,
  },
  { href: 'https://github.com/avivasyuta', key: 'github', icon: <FiGithub size={18} /> },
  {
    href: 'https://www.instagram.com/avivasyuta/',
    key: 'instagram',
    icon: <FiInstagram size={18} />,
  },
] as const;

type SocialLinksProps = {
  locale: Locale;
  className?: string;
};

// Round glassy buttons that sit on the colored banners of the home page
export function SocialLinks({ locale, className }: SocialLinksProps) {
  const labels = dictionaries[locale].home.social;

  return (
    <div className={cn('flex items-center gap-2', className)}>
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={labels[link.key]}
          title={labels[link.key]}
          className="flex size-12 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white hover:text-black"
        >
          {link.icon}
        </a>
      ))}
    </div>
  );
}
