'use client';

import { useTranslations } from 'next-intl';
import { Gauge, ScrollText, Search, User, UserCheck } from 'lucide-react';
import { HeaderIconButton } from '@/components/header/common/header-icon-button';
import { HeaderIconLink } from '@/components/header/common/header-icon-link';
import useAuthDialog from '@/hooks/authentication/useAuthDialog';
import useAuthentication from '@/hooks/authentication/useAuthentication';
import { HeaderCartButton } from './cart/header-cart-button';

export function HeaderActions({
  className,
  onToggleSearch,
  hideSearchIcon,
}: {
  className?: string;
  onToggleSearch?: () => void;
  hideSearchIcon?: boolean;
}) {
  const t = useTranslations('layout.header');
  const { isAuthenticated, loading } = useAuthentication();
  const { openDialog } = useAuthDialog();

  if (loading) {
    return null;
  }

  return (
    <div className={`flex items-center gap-5 text-nowrap ${className}`}>
      {onToggleSearch && !hideSearchIcon && (
        <HeaderIconButton icon={Search} text={t('shortSearch')} onClick={onToggleSearch} />
      )}

      <div className="flex gap-5">
        <HeaderIconLink icon={ScrollText} text={t('wishlists')} href="/#" />
        {isAuthenticated ? (
          <HeaderIconLink icon={UserCheck} text={t('account')} href="/account" />
        ) : (
          <HeaderIconButton icon={User} text={t('signIn')} onClick={() => openDialog('login')} />
        )}
        <HeaderCartButton />
      </div>
    </div>
  );
}
