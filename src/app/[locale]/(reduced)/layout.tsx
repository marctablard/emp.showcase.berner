import { ReactNode } from 'react';
import Footer, { FooterWrapper, LegalFooter } from '@/components/footer/footer';
import { HeaderCheckout } from '@/components/header/header-checkout';

type Props = {
  children: ReactNode;
};

export default async function LocaleLayout({ children }: Props) {
  return (
    <>
      <HeaderCheckout />
      <main className="flex-grow mt-22 md:mt-36">
        <div className="bg-white/80 mx-auto w-[90%] p-4 mb-6">{children}</div>
      </main>
      <FooterWrapper>
        <Footer reduced />
      </FooterWrapper>
      <LegalFooter />
    </>
  );
}
