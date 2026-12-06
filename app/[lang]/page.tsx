import {notFound} from 'next/navigation';
import {isLang} from '../content';
import {Home} from '../site';

export default async function Page({params}:PageProps<'/[lang]'>) {
  const {lang}=await params;
  if(!isLang(lang)) notFound();
  return <Home lang={lang}/>;
}
