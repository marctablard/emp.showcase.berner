import { useTranslations } from 'next-intl';
import TopBannerAnnouncement from '@/components/cms/top-banner-announcement';
import { LanguageSwitcher } from '@/components/header/common/header-language-switcher';
import { Separator } from '@/components/ui/separator';
import { useBreakpoint } from '@/hooks/useBreakpoint';
import { Link } from '@/i18n/navigation';
import { CurrencySwitcher } from '../common/header-currency-switcher';
import { SiteSwitcher } from '../common/header-site-switcher';

export function HeaderTopBanner() {
  const t = useTranslations('layout.header');
  const isExtraLargeScreen = useBreakpoint('xl');
  return (
    <div className="bg-primary text-white flex items-center -mx-2 lg:-mx-4 -mt-1 h-[34px] px-8 lg:px-10">
      <div className="flex justify-between items-center self-stretch w-full">
        <div className="flex grow basis-0 shrink-0 justify-end items-center gap-6 text-nowrap">
          <div className="top-bar-link active">
            <Link title={t('shop')} href="/shop">
              <span className="link-list-title">{t('shop')}</span>
            </Link>
          </div>
          <div className="top-bar-link">
            <Link title={t('company')} href="/company">
              <span className="link-list-title">{t('company')}</span>
            </Link>
          </div>
          <div className="top-bar-link">
            <Link title={t('corporateResponsibility')} href="/cr">
              <span className="link-list-title">{t('corporateResponsibility')}</span>
            </Link>
          </div>
          <div className="top-bar-link">
            <Link title={t('career')} href="/career">
              <span className="link-list-title">{t('career')}</span>
            </Link>
          </div>
          <div className="top-bar-link">
            <Link title={t('contact')} href="/contact">
              <span className="link-list-title">{t('contact')}</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
