import { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { Cart } from '@platform/services/model/cart';
import { InfoIcon, ShoppingCart } from 'lucide-react';
import { HeaderMiniCartContent } from '@/components/header/common/cart/header-mini-cart-content';
import { Badge } from '@/components/ui/badge';
import { UINotification } from '@/components/ui/molecules/ui-notification';
import { Spinner } from '@/components/ui/spinner';
import { MiniCartTooltipContent, Tooltip, TooltipTrigger } from '@/components/ui/tooltip';
import { useCart } from '@/hooks/cart/useCart';
import { useCartTotal } from '@/hooks/cart/useCartTotal';
import { useNotifications } from '@/hooks/notifications/useNotifications';
import { useBreakpoint } from '@/hooks/useBreakpoint';
import { formatCurrency } from '@/lib/utils';
import { StorefrontNotification } from '@/platform/services/model/notification/notification';

interface HeaderCartButtonProps {
  initialCart?: Cart | null;
  showSum?: boolean;
}

export function HeaderCartButton({ initialCart, showSum = true }: HeaderCartButtonProps) {
  const t = useTranslations('layout.header');
  const router = useRouter();
  const { cartTotal, currency } = useCartTotal();
  // Pass initialCart directly to useCart to skip loading
  const { cart, loading } = useCart(initialCart);
  const [scrollHeight, setScrollHeight] = useState(false);
  const scrollContainer = useRef<HTMLDivElement>(null);
  const isMediumScreen = useBreakpoint('md');
  const [notifications, setNotifications] = useState<StorefrontNotification[]>([]);

  const { registerNotificationListener, unregisterNotificationListener } = useNotifications();

  // Store subscription ID for cleanup
  const subscriptionIdRef = useRef<string | null>(null);
  // Register for cart notifications on mount
  useEffect(() => {
    // Handler for cart notifications
    const handleCartNotification = (notification: StorefrontNotification | string) => {
      if (typeof notification === 'string') {
        // Remove notification with matching ID from state
        setNotifications((prev) => prev.filter((item) => item.id !== notification));
        return true;
      }
      console.log('headerCartButton notification', notification);
      if (notification.recipient_id !== cart?.id) {
        return false;
      }
      setNotifications((prev) => [...prev, notification]);
      // Mark as consumed to prevent toast display
      //markNotificationAsConsumed(notification.id);

      // Return true to indicate this notification was consumed
      return false;
    };

    // Register for CART notifications
    subscriptionIdRef.current = registerNotificationListener('CART', handleCartNotification);

    // Cleanup on unmount
    return () => {
      if (subscriptionIdRef.current) {
        unregisterNotificationListener(subscriptionIdRef.current);
        subscriptionIdRef.current = null;
      }
    };
  }, [registerNotificationListener, unregisterNotificationListener, cart?.id]);

  const openChange = () => {
    setTimeout(() => {
      if (scrollContainer?.current?.offsetHeight && scrollContainer?.current?.offsetHeight >= 300) {
        setScrollHeight(true);
      } else {
        setScrollHeight(false);
      }
    }, 100);
  };

  return (
    <Tooltip onOpenChange={openChange}>
      <TooltipTrigger aria-label={t('viewCart')} onClick={() => router.push('/cart')}>
        <div className="relative flex flex-col text-white items-center min-w-12 rounded-sm p-0.5 hover:bg-primary hover:text-white transition-colors focus-visible:outline-2 focus:outline-primary cursor-pointer">
          <Badge
            variant="white"
            className="h-5 min-w-5 rounded-full px-1 tabular-nums tracking-normal absolute top-0 right-0"
          >
            {loading ? (
              <Spinner color="primary" variant="xs" />
            ) : (
              cart?.items.reduce((acc, item) => acc + item.quantity, 0) || 0
            )}
          </Badge>
          <ShoppingCart width="32" height="32" />
          <p className="text-sm font-bold -mt-1">{t('cart')}</p>
        </div>

        {/* Notification icon that appears only when hasNotifications is true */}
        {notifications.length > 0 && (
          <UINotification icon={InfoIcon} iconSize={24} className="bottom-[-48px] right-0 absolute" animate="pulse" />
        )}
      </TooltipTrigger>
      <MiniCartTooltipContent sideOffset={24}>
        <HeaderMiniCartContent
          loading={loading}
          cart={cart}
          scrollHeight={scrollHeight}
          scrollContainer={scrollContainer}
        />
      </MiniCartTooltipContent>
    </Tooltip>
  );
}
