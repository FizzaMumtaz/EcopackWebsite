import type { Metadata } from 'next';
import { ProductLinePage } from '@/components/products/ProductLinePage';
import { BOTTLES } from '@/content/catalogue';
import { BOTTLES_PAGE } from '@/content/products';
import { ROUTES } from '@/content/routes';
import { pageMetadata } from '@/lib/metadata';

export const metadata: Metadata = pageMetadata({ ...BOTTLES_PAGE.meta, path: ROUTES.petBottles });

export default function PetBottlesPage() {
  return <ProductLinePage kind="bottle" path={ROUTES.petBottles} name="PET Bottles" content={BOTTLES_PAGE} items={BOTTLES} />;
}
