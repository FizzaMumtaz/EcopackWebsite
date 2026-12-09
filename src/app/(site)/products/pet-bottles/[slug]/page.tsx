import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProductDetail, productMetaDescription } from '@/components/products/ProductDetail';
import { BOTTLES, productPath } from '@/content/catalogue';
import { pageMetadata } from '@/lib/metadata';

export const dynamicParams = false;

export function generateStaticParams() {
  return BOTTLES.map((b) => ({ slug: b.slug }));
}

function find(slug: string) {
  return BOTTLES.find((b) => b.slug === slug);
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const item = find((await params).slug);
  if (!item) return {};
  return pageMetadata({ title: `${item.name} — PET Bottle`, description: productMetaDescription(item), path: productPath(item) });
}

export default async function BottlePage({ params }: { params: Promise<{ slug: string }> }) {
  const item = find((await params).slug);
  if (!item) notFound();
  return <ProductDetail item={item} />;
}
