import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProductDetail, productMetaDescription } from '@/components/products/ProductDetail';
import { PREFORMS, productPath } from '@/content/catalogue';
import { pageMetadata } from '@/lib/metadata';

export const dynamicParams = false;

export function generateStaticParams() {
  return PREFORMS.map((p) => ({ slug: p.slug }));
}

function find(slug: string) {
  return PREFORMS.find((p) => p.slug === slug);
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const item = find((await params).slug);
  if (!item) return {};
  return pageMetadata({ title: `${item.name} — PET Preform`, description: productMetaDescription(item), path: productPath(item) });
}

export default async function PreformPage({ params }: { params: Promise<{ slug: string }> }) {
  const item = find((await params).slug);
  if (!item) notFound();
  return <ProductDetail item={item} />;
}
