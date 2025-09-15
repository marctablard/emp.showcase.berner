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
        <div className="bg-white mx-auto max-w-[90%] py-6">{children}</div>
      </main>
      <FooterWrapper>
        <FooterLinks />
        <Footer />
      </FooterWrapper>
      <LegalFooter />
    </>
  );
}
