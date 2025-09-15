'use client';

import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { Instagram, Linkedin, Mail, Youtube } from 'lucide-react';
import { useNewsletterForm } from '@/hooks/newsletter/useNewsletterForm';
import { Link } from '@/i18n/navigation';
import { cn } from '@/lib/utils';
import { Form, FormControl, FormField, FormItem, FormMessage } from '../ui/form';
import { InputButton } from '../ui/input';
import UiLink from '../ui/link';

export default function Footer({ reduced = false }: { reduced?: boolean }) {
  const t = useTranslations('layout.footer');
  const { form } = useNewsletterForm();

  return (
    <footer className="w-full">
      <div className="text-sm text-white grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6 p-4 lg:p-6">
        {!reduced && (
          <div>
            <p className="font-bold mb-2">{t('newsletterTitle')}</p>
            <div className="max-w-[560px]">
              <Form {...form}>
                <FormField
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <InputButton
                          placeholder={t('newsletterInput')}
                          {...field}
                          iconButtonAfter={Mail}
                          buttonLabel={t('newsletterButtonLabel')}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </Form>
            </div>
            <p className="mt-2">
              {t('beforePrivacyPolicy')}
              <UiLink type="Link" variant="text" href="/privacy-policy">
                {t('privacyPolicyLink')}
              </UiLink>
              {t('beforeTermsAndConditions')}
              <UiLink type="Link" variant="text" href="/terms-and-conditions">
                {t('termsAndConditionsLink')}
              </UiLink>
              {t('afterTermsAndConditions')}
            </p>
          </div>
        )}
      </div>
    </footer>
  );
}

export function FooterLinks() {
  const t = useTranslations('layout.footerLinks');

  return (
    <div className="text-white grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6 ml-4 mr-4 lg:ml-6 lg:mr-6 py-4 lg:py-6 border-b border-b-neutral-200">
      <div className="flex flex-col gap-2">
        <p className="text-xl mb-1">{t('selfServicePortal')}</p>
        <UiLink type="Link" href="#" variant="secondary" size="s">
          {t('bestellungen')}
        </UiLink>
        <UiLink type="Link" href="#" variant="secondary" size="s">
          {t('rechnungen')}
        </UiLink>
        <UiLink type="Link" href="#" variant="secondary" size="s">
          {t('merklisten')}
        </UiLink>
        <UiLink type="Link" href="#" variant="secondary" size="s">
          {t('nachbestellungen')}
        </UiLink>
        <UiLink type="Link" href="#" variant="secondary" size="s">
          {t('dauerauftrag')}
        </UiLink>
        <UiLink type="Link" href="#" variant="secondary" size="s">
          {t('reparaturenRucksendungen')}
        </UiLink>
      </div>
      <div className="flex flex-col gap-2">
        <p className="text-xl mb-1">{t('services')}</p>
        <UiLink type="Link" href="#" variant="secondary" size="s">
          {t('beraRegalsystem')}
        </UiLink>
        <UiLink type="Link" href="#" variant="secondary" size="s">
          {t('beraSmart')}
        </UiLink>
        <UiLink type="Link" href="#" variant="secondary" size="s">
          {t('chemicalSafetyManagement')}
        </UiLink>
        <UiLink type="Link" href="#" variant="secondary" size="s">
          {t('eProcurement')}
        </UiLink>
        <UiLink type="Link" href="#" variant="secondary" size="s">
          {t('produktfinder')}
        </UiLink>
      </div>
      <div className="flex flex-col gap-2">
        <p className="text-xl mb-1">{t('sortiment')}</p>
        <UiLink type="Link" href="#" variant="secondary" size="s">
          {t('produktneuheiten')}
        </UiLink>
        <UiLink type="Link" href="#" variant="secondary" size="s">
          {t('anwendungsgebiete')}
        </UiLink>
        <UiLink type="Link" href="#" variant="secondary" size="s">
          {t('productCompliance')}
        </UiLink>
        <UiLink type="Link" href="#" variant="secondary" size="s">
          {t('katalogeBroschueren')}
        </UiLink>
        <UiLink type="Link" href="#" variant="secondary" size="s">
          {t('aktionsuebersicht')}
        </UiLink>
      </div>
      <div className="flex flex-col gap-2">
        <p className="text-xl mb-1">{t('werWirSind')}</p>
        <UiLink type="Link" href="#" variant="secondary" size="s">
          {t('wasWirAnbieten')}
        </UiLink>
        <UiLink type="Link" href="#" variant="secondary" size="s">
          {t('wasUnsAntreibt')}
        </UiLink>
        <UiLink type="Link" href="#" variant="secondary" size="s">
          {t('corporateResponsibility')}
        </UiLink>
        <UiLink type="Link" href="#" variant="secondary" size="s">
          {t('karriere')}
        </UiLink>
      </div>
      <div className="flex flex-col gap-2">
        <p className="text-xl mb-1">{t('onlinePlanner')}</p>
      </div>
      <div className="flex flex-col gap-2">
        <p className="text-xl mb-1">{t('aboutUs')}</p>
        <UiLink type="Link" href="#" variant="secondary" size="s">
          <Linkedin />
          Linkedin
        </UiLink>
        <UiLink type="Link" href="#" variant="secondary" size="s">
          <Youtube />
          Youtube
        </UiLink>
        <UiLink type="Link" href="#" variant="secondary" size="s">
          <Instagram />
          Instagram
        </UiLink>
      </div>
    </div>
  );
}

export function FooterWrapper({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div className="flex-grow">
      <div className="grid gap-x-4 md:gap-x-6">
        <div data-slot="footer" className={cn('bg-black', className)} {...props}>
          <div className="bg-primary px-4 py-2 flex">
            <Image
              src="/images/logo-footer.png"
              alt="Berner"
              className="min-w-12 h-auto pt-1"
              width={80}
              height={20}
              style={{ objectFit: 'contain' }}
            />
            <span className="font-bold text-md ml-4 mt-[5px] vertical-align-middle">PUSHING THE LIMITS.</span>
          </div>
          {props.children}
        </div>
      </div>
    </div>
  );
}

export function LegalFooter() {
  const t = useTranslations('layout.footerLegal');

  return (
    <div className="flex-grow">
      <div className="">
        <div data-slot="legal-footer" className="px-4 py-3 h-16 bg-white">
          <div className="flex flex-col md:flex-row gap-2 lg:gap-6 flex-wrap text-sm text-black">
            <p className="flex-grow text-center md:text-left">{t('copyright')}</p>
            <div className="flex flex-grow gap-6 justify-between md:justify-end">
              <Link
                href="/privacy-policy"
                className="hover:underline outline-none focus-visible:rounded-xs focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-white"
              >
                {t('privacyPolicy')}
              </Link>
              <Link
                href="/imprint"
                className="hover:underline outline-none focus-visible:rounded-xs focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-white"
              >
                {t('imprint')}
              </Link>
              <Link
                href="/terms-and-conditions"
                className="hover:underline outline-none focus-visible:rounded-xs focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-white"
              >
                {t('termsAndConditions')}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
