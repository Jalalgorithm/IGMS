import { isNavGroup, type NavEntry, type NavItem } from './types';

/**
 * Shared by the header and the footer so the two can never drift apart.
 *
 * The three programmes sit under Focus Areas rather than along the bar: seven
 * top-level links plus a Donate button crowded the header and gave a
 * programme the same weight as the section describing all of them.
 */
export const NAV_ENTRIES: readonly NavEntry[] = [
  { targetId: 'about', label: 'About' },
  {
    id: 'nav-focus-areas',
    label: 'Focus Areas',
    targetId: 'focus-areas',
    children: [
      { targetId: 'disability-access', label: 'Everyday Access Tech' },
      { targetId: 'lift-project', label: 'The Lift Project' },
      { targetId: 'stem-sports', label: 'STEM Sports' },
      { targetId: 'launchpad', label: 'LaunchPad101' },
      { targetId: 'menospaces', label: 'MenoSPACES' },
    ],
  },
  { targetId: 'easyask', label: 'EasyAsk' },
  {
    id: 'nav-join',
    label: 'Join',
    children: [
      { targetId: 'waitlist', label: 'Join the waitlist' },
      { targetId: 'resources-guidebooks', label: 'Request access' },
    ],
  },
];

/**
 * Every destination as one flat list, for the footer and the mobile menu —
 * a nested flyout inside an already-expanded menu helps nobody.
 */
export const NAV_ITEMS: readonly NavItem[] = NAV_ENTRIES.flatMap((entry) =>
  isNavGroup(entry)
    ? [
        ...(entry.targetId ? [{ targetId: entry.targetId, label: entry.label }] : []),
        ...entry.children,
      ]
    : [entry],
);

/**
 * Donate lives in the header only — never repeated in the footer or between
 * sections. Swap the placeholder for the live Stripe payment link.
 */
export const DONATE_URL =
  import.meta.env.VITE_DONATE_URL ?? 'https://buy.stripe.com/REPLACE_WITH_STRIPE_LINK';

/**
 * The two programmes IGMS is the UK delivery partner for. Canonical forms —
 * theliftproject.global redirects to www, so the www form is used directly.
 * Single source of truth: these appear in the hero card and in each
 * programme's own section.
 */
export const PARTNER_LINKS = {
  liftProject: 'https://www.theliftproject.global/',
  stemSports: 'https://stemsports.com/',
} as const;

export const ORG = {
  legalName: 'Integrated Global Menospace Solutions CIC',
  shortName: 'IGMS',
  /** Public contact inbox — also printed on the programme posters. */
  email: 'hello@igms-cic.org',
  /** Companies House number — shown in the footer and the waitlist emails. */
  registeredNumber: '16227437',
  address: 'Office 11436, 182–184 High Street North, East Ham, London E6 2JA, United Kingdom',
  officePhone: '+44 (0) 20 8058 5041',
  officePhoneHref: 'tel:+442080585041',
  /** UK WhatsApp line — shown in the hero and footer so contact never depends on a form. */
  whatsappNumber: '+44 (0) 7464 235009',
  whatsappUrl: 'https://wa.me/447464235009',
  instagramHandle: '@igms.cic',
  instagramUrl: 'https://www.instagram.com/igms.cic',
  /**
   * ICO data-protection register — a separate registration from the company
   * number above, and the one that matters to anyone deciding whether to hand
   * over their details on the waitlist or in EasyAsk.
   */
  icoRegistration: 'ZB971396',
  /** Deep link to the register entry, not the ICO homepage: it verifies in one click. */
  icoRegisterUrl: 'https://ico.org.uk/ESDWebPages/Entry/ZB971396',
} as const;

/**
 * The Nigerian sister organisation, a company limited by guarantee. Fields
 * left null are still pending with the client; the footer says so rather than
 * printing a placeholder or linking nowhere.
 */
export const ORG_NG = {
  legalName: 'Integrated Global Menospace Solutions LBG',
  shortName: 'IGMS-LBG',
  rcNumber: '8736311',
  lagosAddress: null as string | null,
  whatsappNumber: '+234 809 688 8555',
  whatsappUrl: 'https://wa.me/2348096888555',
  email: 'hello@igms-lbg.org.ng',
  websiteUrl: 'https://www.igms-lbg.org.ng',
  websiteLabel: 'www.igms-lbg.org.ng',
  ndpcNumber: null as string | null,
  privacyPolicyUrl: null as string | null,
  healthApproval: 'LSMH/HCH/073/Vol. II/15',
  healthApprovalDate: 'April 2025',
  hefamaaAccreditation: null as string | null,
};
