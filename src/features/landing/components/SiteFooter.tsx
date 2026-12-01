import type { ReactNode } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import megBadge from '@/assets/brand/meg-licensed-champion-2026.png';
import mark from '@/assets/brand/igms-mark.png';
import { InstagramIcon, WhatsAppIcon } from '@/components/shared/SocialIcons';
// Imported from the legal feature's leaf modules rather than its barrel: the
// barrel re-exports PolicyPage, which renders this footer, and going through
// it would make the two features' barrels circular.
import { PrivacySettingsButton } from '@/features/legal/components/PrivacySettingsButton';
import { POLICIES, policyPath } from '@/features/legal/policies';
import { scrollToSection } from '@/utils/scrollToSection';
import { NAV_ITEMS, ORG, ORG_NG } from '../navigation';

const LINK =
  'font-medium text-ivory underline decoration-ivory/40 underline-offset-[3px] hover:text-marigold hover:decoration-marigold';

const NewTab = () => <span className="sr-only"> (opens in a new tab)</span>;

/** A pending value, shown as such rather than as a bracketed placeholder. */
const Pending = ({ children = 'Pending' }: { children?: ReactNode }) => (
  <span className="italic text-ivory/60">{children}</span>
);

const Detail = ({ heading, children }: { heading: string; children: ReactNode }) => (
  <div>
    <h4 className="m-0 mb-2 font-sans text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-marigold">
      {heading}
    </h4>
    <div className="font-sans text-[0.8125rem] leading-relaxed text-ivory/80">{children}</div>
  </div>
);

/**
 * Two organisations, two jurisdictions: the UK CIC and the Nigerian LBG each
 * get a column carrying their own registration and data-protection details,
 * so a visitor can tell at a glance which body holds their data.
 *
 * The mark is used rather than the full lockup: the wordmark is terracotta on
 * near-white, which does not survive being placed on charcoal.
 */
export const SiteFooter = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const handleSectionClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    targetId: string,
  ): void => {
    event.preventDefault();
    if (pathname === '/') {
      scrollToSection(targetId);
      return;
    }
    // Go home with the section in the address: the router's scroll handling
    // lands on it once the page has rendered.
    navigate(`/#${targetId}`);
  };

  return (
    <footer className="on-dark bg-charcoal px-6 pb-10 pt-16 text-ivory md:px-12">
      <div className="mx-auto max-w-[80rem]">
        {/* Brand + site navigation */}
        <div className="mb-12 flex flex-col gap-8 border-b border-ivory/15 pb-10">
          <div className="flex items-center gap-3">
            <img src={mark} alt="" className="h-12 w-auto object-contain" aria-hidden="true" />
            <span className="font-display text-xl font-semibold text-marigold">
              Integrated Global Menospace Solutions
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-6">
            <nav aria-label="Footer">
              <ul className="m-0 flex list-none flex-wrap gap-x-6 gap-y-3 p-0">
                {NAV_ITEMS.map((item) => (
                  <li key={item.targetId}>
                    <a
                      href={`#${item.targetId}`}
                      onClick={(event) => handleSectionClick(event, item.targetId)}
                      className="font-sans text-sm font-medium text-ivory/85 no-underline hover:text-marigold"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <img
              src={megBadge}
              alt="Menopause Experts Licensed Champion 2026"
              width={240}
              height={217}
              className="ml-auto h-24 w-auto shrink-0 sm:h-28"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16">
          {/* United Kingdom */}
          <section aria-labelledby="footer-uk" className="flex flex-col gap-6">
            <div>
              <p className="m-0 mb-1 font-sans text-xs font-semibold uppercase tracking-[0.12em] text-ivory/60">
                United Kingdom
              </p>
              <h3 id="footer-uk" className="m-0 font-display text-2xl font-semibold text-ivory">
                IGMS-CIC
              </h3>
            </div>

            <Detail heading="Registered office">
              <address className="not-italic">
                <strong className="font-semibold text-ivory">{ORG.legalName}</strong>
                <br />
                {ORG.address}
              </address>
            </Detail>

            <Detail heading="Contact">
              <ul className="m-0 flex list-none flex-col gap-1.5 p-0">
                <li>
                  Email:{' '}
                  <a href={`mailto:${ORG.email}`} className={LINK}>
                    {ORG.email}
                  </a>
                </li>
                <li>
                  Office:{' '}
                  <a href={ORG.officePhoneHref} className={LINK}>
                    {ORG.officePhone}
                  </a>
                </li>
                <li>
                  <a
                    href={ORG.whatsappUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className={`${LINK} inline-flex items-center gap-2`}
                  >
                    <WhatsAppIcon />
                    WhatsApp {ORG.whatsappNumber}
                    <NewTab />
                  </a>
                </li>
                <li>
                  <a
                    href={ORG.instagramUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className={`${LINK} inline-flex items-center gap-2`}
                  >
                    <InstagramIcon />
                    <span>
                      <span className="sr-only">Instagram </span>
                      {ORG.instagramHandle}
                    </span>
                    <NewTab />
                  </a>
                </li>
              </ul>
            </Detail>

            <Detail heading="Data protection">
              <p className="m-0">
                Registered with the Information Commissioner&rsquo;s Office (ICO).
                <br />
                ICO registration no.{' '}
                <strong className="font-semibold text-ivory">{ORG.icoRegistration}</strong> ·{' '}
                <a
                  href={ORG.icoRegisterUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className={LINK}
                >
                  Verify at ico.org.uk
                  <NewTab />
                </a>
              </p>
            </Detail>

            <Detail heading="Company">
              <p className="m-0">
                Asset-locked, non-profit Community Interest Company · Company number{' '}
                <strong className="font-semibold text-ivory">{ORG.registeredNumber}</strong>
              </p>
            </Detail>
          </section>

          {/* Nigeria */}
          <section
            aria-labelledby="footer-ng"
            className="flex flex-col gap-6 border-t border-ivory/15 pt-12 md:border-l md:border-t-0 md:pl-16 md:pt-0"
          >
            <div>
              <p className="m-0 mb-1 font-sans text-xs font-semibold uppercase tracking-[0.12em] text-ivory/60">
                Nigeria · Coming soon
              </p>
              <h3 id="footer-ng" className="m-0 font-display text-2xl font-semibold text-ivory">
                {ORG_NG.shortName}
              </h3>
            </div>

            <Detail heading="Lagos office">
              <p className="m-0">
                <strong className="font-semibold text-ivory">{ORG_NG.legalName}</strong>
                <br />
                {ORG_NG.lagosAddress ?? <Pending>Address to be confirmed</Pending>}
              </p>
            </Detail>

            <Detail heading="Contact">
              <ul className="m-0 flex list-none flex-col gap-1.5 p-0">
                <li>
                  <a
                    href={ORG_NG.whatsappUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className={`${LINK} inline-flex items-center gap-2`}
                  >
                    <WhatsAppIcon />
                    WhatsApp {ORG_NG.whatsappNumber}
                    <NewTab />
                  </a>
                </li>
                <li>
                  Email:{' '}
                  <a href={`mailto:${ORG_NG.email}`} className={LINK}>
                    {ORG_NG.email}
                  </a>
                </li>
                <li>
                  Website:{' '}
                  <a
                    href={ORG_NG.websiteUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className={LINK}
                  >
                    {ORG_NG.websiteLabel}
                    <NewTab />
                  </a>
                </li>
              </ul>
            </Detail>

            <Detail heading="Data protection">
              <p className="m-0">
                Your details are handled under the{' '}
                <strong className="font-semibold text-ivory">
                  Nigeria Data Protection Act 2023
                </strong>
                .
                <br />
                Nigeria Data Protection Commission (NDPC) registration:{' '}
                {ORG_NG.ndpcNumber ? (
                  <strong className="font-semibold text-ivory">{ORG_NG.ndpcNumber}</strong>
                ) : (
                  <Pending>in progress</Pending>
                )}
                <br />
                {ORG_NG.privacyPolicyUrl ? (
                  <a href={ORG_NG.privacyPolicyUrl} className={LINK}>
                    Nigeria Privacy Policy
                  </a>
                ) : (
                  <>
                    Nigeria Privacy Policy: <Pending>coming soon</Pending>
                  </>
                )}
              </p>
            </Detail>

            <Detail heading="Regulatory & compliance">
              <p className="m-0">
                Lagos State Ministry of Health approval:{' '}
                <strong className="font-semibold text-ivory">{ORG_NG.healthApproval}</strong> (
                {ORG_NG.healthApprovalDate})
                <br />
                HEFAMAA accreditation:{' '}
                {ORG_NG.hefamaaAccreditation ? (
                  <strong className="font-semibold text-ivory">
                    {ORG_NG.hefamaaAccreditation}
                  </strong>
                ) : (
                  <Pending />
                )}
              </p>
            </Detail>

            <Detail heading="About our service">
              <p className="m-0">
                We are not a clinical service. We do not diagnose medical conditions or prescribe
                medicines. If you need medical care, please see a doctor or other licensed health
                professional. In an emergency, go to the nearest hospital.
              </p>
            </Detail>

            <Detail heading="Company">
              <p className="m-0">
                Social Enterprise, Limited by Guarantee · Company number{' '}
                <strong className="font-semibold text-ivory">RC {ORG_NG.rcNumber}</strong>
              </p>
              <p className="m-0 mt-1.5">
                Website:{' '}
                <a href={ORG_NG.websiteUrl} target="_blank" rel="noreferrer noopener" className={LINK}>
                  {ORG_NG.websiteLabel}
                  <NewTab />
                </a>
              </p>
            </Detail>
          </section>
        </div>

        {/* Legal bar */}
        <div className="mt-14 border-t border-ivory/15 pt-6">
          <nav aria-label="Legal" className="mb-5">
            <ul className="m-0 flex list-none flex-wrap items-center gap-x-6 gap-y-3 p-0">
              {POLICIES.map((policy) => (
                <li key={policy.slug}>
                  <Link
                    to={policyPath(policy.slug)}
                    className="font-sans text-sm font-medium text-ivory/85 no-underline hover:text-marigold"
                  >
                    {policy.title}
                  </Link>
                </li>
              ))}
              <li>
                <PrivacySettingsButton />
              </li>
            </ul>
          </nav>

          <div className="font-sans text-xs text-ivory/70">
            <p className="m-0">
              &copy; {new Date().getFullYear()} Integrated Global Menospace Solutions. All rights
              reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
