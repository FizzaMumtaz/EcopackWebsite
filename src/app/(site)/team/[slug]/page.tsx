import type { Metadata } from 'next';
import { renderTeam, teamPageMeta, teamParams } from '@/views/registry';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = teamParams;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return teamPageMeta((await params).slug, 'en');
}

export default async function Page({ params }: Props) {
  return renderTeam((await params).slug, 'en');
}
