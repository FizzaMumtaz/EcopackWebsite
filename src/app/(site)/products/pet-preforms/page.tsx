import type { Metadata } from 'next';
import { ProductLinePage } from '@/components/products/ProductLinePage';
import { PREFORMS } from '@/content/catalogue';
import { PREFORMS_PAGE } from '@/content/products';
import { ROUTES } from '@/content/routes';
import { pageMetadata } from '@/lib/metadata';

export const metadata: Metadata = pageMetadata({ ...PREFORMS_PAGE.meta, path: ROUTES.petPreforms });

export default function PetPreformsPage() {
  return <ProductLinePage kind="preform" path={ROUTES.petPreforms} name="PET Preforms" content={PREFORMS_PAGE} items={PREFORMS} />;
}
