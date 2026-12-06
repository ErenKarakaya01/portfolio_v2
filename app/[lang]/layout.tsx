import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isLang, langs } from '../content';
import '../style.css';

export const metadata: Metadata = {
  title:{ default:'Eren Karakaya — Fullstack Developer', template:'%s — Eren Karakaya' },
  description:'Eren Karakaya, fullstack developer in Eskişehir. Selected work in real-time interfaces, integrations and reporting.',
  alternates:{languages:{en:'/',tr:'/tr'}},
};

export const generateStaticParams = () => langs.map(lang => ({lang}));
export const dynamicParams = false;

export default async function Layout({ children, params }: LayoutProps<'/[lang]'>) {
  const {lang} = await params;
  if (!isLang(lang)) notFound();
  return <html lang={lang}><body>{children}</body></html>;
}
