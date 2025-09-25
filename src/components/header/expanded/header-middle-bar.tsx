import { useTranslations } from 'next-intl';
import { HeaderActions } from '@/components/header/common/header-actions';
import { HeaderLogo } from '@/components/header/common/header-logo';
import { HeaderSearch } from '@/components/header/common/search/header-search';
import { SearchInputProps } from '@/hooks/search/useSearchInput';
import { useBreakpoint } from '@/hooks/useBreakpoint';

export function HeaderMiddleBar(props: SearchInputProps) {
  const t = useTranslations('layout.header');
  const isExtraLargeScreen = useBreakpoint('xl');
  const isLargeScreen = useBreakpoint('lg');
  const {} = props;

  return (
    <div
      className={`relative flex self-stretch w-full pt-4 items-center justify-between has-[.search]:[&_.hide-on-focus]:opacity-0 has-[.search]:[&_.hide-on-focus]:w-0`}
    >
      <div className="w-[223px] transition-all duration-100 hide-on-focus">
        <HeaderLogo
          width={226}
          height={56}
          className="absolute top-[10px] left-[26px] min-w-[226px] min-h-[56px]"
          title={t('home')}
        />
      </div>
      <HeaderSearch small={!isExtraLargeScreen} show={isLargeScreen} searchInput={props} />
      <HeaderActions className="hide-on-focus" onToggleSearch={props.toggleSearch} hideSearchIcon={isLargeScreen} />
    </div>
  );
}
