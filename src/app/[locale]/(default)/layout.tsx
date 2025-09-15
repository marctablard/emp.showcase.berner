import { ReactNode } from 'react';
import Footer from '@/components/footer';
import { FooterLinks, FooterWrapper, LegalFooter } from '@/components/footer/footer';
import { Header } from '@/components/header/header';

type Props = {
  children: ReactNode;
};

export default async function LocaleLayout({ children }: Props) {
  return (
    <>
      <Header />
      <main className="flex-grow mt-22 md:mt-36">
        <div className="bg-white/80 mx-auto w-[95%] p-4 mb-6">
          <div className="bg-white p-4">{children}</div>
        </div>
      </main>
      <FooterWrapper>
        <FooterLinks />
        <Footer />
      </FooterWrapper>
      <LegalFooter />
    </>
  );
}
