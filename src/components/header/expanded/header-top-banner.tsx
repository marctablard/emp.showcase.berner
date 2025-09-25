import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { LanguageSwitcher } from '../common/header-language-switcher';

export function HeaderTopBanner() {
  const t = useTranslations('layout.header');
  return (
    <div className="bg-primary text-white flex items-center -mx-2 lg:-mx-4 -mt-1 h-[34px] px-8 lg:px-10">
      <div className="flex justify-between items-center self-stretch w-full">
        <div className="flex grow basis-0 shrink-0 items-center gap-6 text-nowrap justify-end">
          <div className="top-bar-link active">
            <Link title={t('shop')} href="/">
              <span className="link-list-title">{t('shop')}</span>
            </Link>
          </div>
          <div className="top-bar-link">
            <Link title={t('company')} href="#">
              <span className="link-list-title">{t('company')}</span>
            </Link>
          </div>
          <div className="top-bar-link">
            <Link title={t('corporateResponsibility')} href="#">
              <span className="link-list-title">{t('corporateResponsibility')}</span>
            </Link>
          </div>
          <div className="top-bar-link">
            <Link title={t('career')} href="#">
              <span className="link-list-title">{t('career')}</span>
            </Link>
          </div>
          <div className="top-bar-link">
            <Link title={t('contact')} href="/contact">
              <span className="link-list-title">{t('contact')}</span>
            </Link>
          </div>
          <div className="top-bar-link">
            <LanguageSwitcher />
          </div>
        </div>
      </div>
    </div>
  );
}
