import Image from 'next/image';
import { Icon } from '@/components/Icon';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CUSTOMER_LOGOS } from '@/content/home';
import { LOCATIONS } from '@/content/site';

/** Customers + footprint. Logos appear only once permission-cleared logos are added to CUSTOMER_LOGOS. */
export function TrustFootprint() {
  return (
    <section aria-labelledby="trust-title" className="section-y bg-cream">
      <div className="container-page grid gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading
            id="trust-title"
            eyebrow="Trusted in Pakistan and beyond"
            title="A PET bottle supplier to leading national and multinational brands"
            intro="For more than three decades, beverage, food and pharmaceutical companies have relied on EcoPack for dependable PET packaging and on-time supply — in Pakistan and in international markets."
          />
          {CUSTOMER_LOGOS.length > 0 ? (
            <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3" aria-label="Selected customers">
              {CUSTOMER_LOGOS.map((logo) => (
                <li key={logo.name} className="flex h-20 items-center justify-center rounded-xl bg-white p-4">
                  <Image src={logo.src} alt={logo.name} width={logo.width} height={logo.height} className="max-h-12 w-auto object-contain" />
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <div className="rounded-3xl bg-white p-8 shadow-soft md:p-10">
          <h3 className="flex items-center gap-3 text-xl font-semibold">
            <Icon name="factory" className="size-7 text-brand-600" />
            Our footprint
          </h3>
          <ul className="mt-6 divide-y divide-line">
            {LOCATIONS.map((l) => (
              <li key={l.name} className="flex items-start gap-4 py-4">
                <Icon name="pin" className="mt-1 size-5 shrink-0 text-brand-600" />
                <div>
                  <p className="font-semibold text-ink">
                    {l.name} <span className="font-normal text-muted">· {l.city}</span>
                  </p>
                  <p className="text-sm">{l.role}</p>
                </div>
              </li>
            ))}
            <li className="flex items-start gap-4 py-4">
              <Icon name="globe" className="mt-1 size-5 shrink-0 text-brand-600" />
              <div>
                <p className="font-semibold text-ink">International markets</p>
                <p className="text-sm">PET bottles and preforms supplied to customers outside Pakistan.</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
