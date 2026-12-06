import {notFound} from 'next/navigation';
import {isLang,projects} from '../../../content';
import {Detail} from '../../../site';

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({slug}) => ({slug}));

export async function generateMetadata({params}:PageProps<'/[lang]/work/[slug]'>) {
  const {lang,slug}=await params;
  const project=projects.find(item=>item.slug===slug);
  if (!isLang(lang) || !project) notFound();
  return {title:project[lang].title, description:project[lang].blurb,
    alternates:{languages:{en:'/work/'+slug,tr:'/tr/work/'+slug}}};
}

export default async function Page({params}:PageProps<'/[lang]/work/[slug]'>) {
  const {lang,slug}=await params;
  const project=projects.find(item=>item.slug===slug);
  if (!isLang(lang) || !project) notFound();
  return <Detail lang={lang} project={project}/>;
}
