import mark from '@/assets/brand/trades-to-data-centres-mark.svg';
import { ORG } from '../navigation';

const LINK =
  'inline-block py-0.5 font-semibold text-charcoal underline decoration-charcoal/30 underline-offset-[3px] hover:text-terracotta hover:decoration-terracotta';

/**
 * The Trades to Data Centres lockup. The gear is the supplied artwork; the
 * wording is live text because the full logo, shrunk to fit here, would put
 * its contact details at about 7px. Wording follows the supplied logo.
 */
export const TradesToDataCentres = () => (
  <div className="flex items-center gap-4 text-left">
    <img src={mark} alt="" width={148} height={148} className="size-16 shrink-0 sm:size-20" />
    <div className="min-w-0">
      <p className="m-0 font-display text-[1.375rem] font-bold leading-tight text-charcoal">
        Trades to Data Centres
      </p>
      <p className="m-0 mt-1 font-sans text-sm font-medium leading-snug text-terracotta">
        Gearing UK tradespeople into new careers
      </p>
      <p className="m-0 mt-1 font-sans text-xs leading-snug text-charcoal/80">
        Electrical · Plumbing · Pipefitting · Telecoms · HVAC
      </p>
      <p className="m-0 mt-1.5 font-sans text-[0.8125rem] leading-normal text-charcoal/80">
        <span className="whitespace-nowrap">
          WhatsApp{' '}
          <a href={ORG.whatsappUrl} target="_blank" rel="noreferrer noopener" className={LINK}>
            07464 235009
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </span>{' '}
        <span className="whitespace-nowrap">
          or call{' '}
          <a href={ORG.officePhoneHref} className={LINK}>
            0208 058 5041
          </a>
        </span>
        <br />
        or email{' '}
        <a href={`mailto:${ORG.email}`} className={LINK}>
          {ORG.email}
        </a>{' '}
        for a virtual meeting
      </p>
    </div>
  </div>
);
