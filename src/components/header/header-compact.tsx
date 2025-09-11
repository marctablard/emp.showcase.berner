import { useTranslations } from 'next-intl';
import { HeaderCartButton } from '@/components/header/common/cart/header-cart-button';
import { HeaderActions } from '@/components/header/common/header-actions';
import { HeaderLogo } from '@/components/header/common/header-logo';
import { HeaderMenu } from '@/components/header/common/header-menu';
import { HeaderSearch } from '@/components/header/common/search/header-search';
import { SearchInputProps } from '@/hooks/search/useSearchInput';

export interface HeaderCompactProps extends SearchInputProps {
  isCollapsedHeader?: boolean;
}

export function HeaderCompact(props: HeaderCompactProps) {
  const { showSearch, activateSearch, isCollapsedHeader } = props;
  const t = useTranslations('layout.header');

  return (
    <>
      <div className="flex justify-between items-center gap-4 px-6 w-full">
        <HeaderSearch small={false} show={showSearch} searchInput={props} isCollapsedHeader={isCollapsedHeader} />

        <div className={`flex items-center ${showSearch ? 'w-0 opacity-0 hidden' : ''}`}>
          <HeaderLogo width={148} height={24} className="min-w-[148px] min-h-[24px]" title={t('home')} />
        </div>
        <div className={`flex gap-8 items-end ${showSearch ? 'w-0 opacity-0 hidden' : ''}`}>
          <HeaderActions onToggleSearch={activateSearch} />
          <HeaderMenu />
        </div>
      </div>
    </>
  );
}
