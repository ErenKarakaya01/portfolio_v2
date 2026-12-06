import Link from 'next/link';
import {copy, history, links, projects, root, type Lang} from './content';
import {OrderBoard, Reveal} from './motion';

type Project = typeof projects[number];
const home = (lang:Lang) => root(lang) || '/';
const other = (lang:Lang):Lang => lang === 'en' ? 'tr' : 'en';

export function Shell({lang, children, slug}: {lang: Lang; children:React.ReactNode; slug?:string}) {
  const t = copy[lang], base = home(lang);
  return <div className="shell">
    <header className="nav">
      <Link href={base} className="brand" aria-label="Eren Karakaya">EK<span>.</span></Link>
      <nav aria-label={lang === 'en' ? 'Main navigation' : 'Ana menü'}>
        <Link href={base + '#work'}>{t.work}</Link><Link href={base + '#experience'}>{t.experience}</Link><Link href="#contact">{t.contact}</Link>
      </nav>
      <Link className="language" href={slug ? root(other(lang)) + '/work/' + slug : home(other(lang))} hrefLang={other(lang)}>{t.language} <span aria-hidden="true">↗</span></Link>
    </header>
    {children}
    <footer id="contact">
      <div><h2>{t.about}</h2><p>{t.footer}</p></div>
      <div className="footer-links"><a href={links.linkedin}>LinkedIn ↗</a><a href={links.github}>GitHub ↗</a><a href={'/cv/eren-karakaya-' + lang + '.pdf'} download>{t.cv} ↓</a></div>
    </footer>
  </div>;
}

function Visual({project,lang}: {project: Project;lang:Lang}) {
  const t = copy[lang];
  if(project.kind === 'pos') return <OrderBoard lang={lang}/>;
  if(project.kind === 'report') return <div className="panel visual report">
    <div className="panel-head"><span>PostgreSQL</span><span>{project[lang].label}</span></div>
    <div><span>{t.scan}</span><div className="rail long" aria-hidden="true"/></div>
    <div><span>{t.index}</span><div className="rail short" aria-hidden="true"/></div>
    <p>↳ {t.match}</p>
  </div>;
  return <div className="panel visual quiz">
    <div className="panel-head"><span>{t.round}</span><i aria-hidden="true"/></div>
    <p>{t.joined}</p><div className="quiz-bars" aria-hidden="true"><i/><i/><i/><i/></div><strong>{t.score}</strong>
  </div>;
}

export function Home({lang}: {lang:Lang}) {
  const t = copy[lang];
  return <Shell lang={lang}><main>
    <section className="hero"><Reveal>
      <p className="eyebrow"><span className="signal"/> {t.location}</p>
      <h1>Eren<br/>Karakaya<span>.</span></h1>
      <p className="role">{t.role}</p>
      <p className="lead">{t.lead}</p>
      <div className="actions"><a href="#work" className="button">{t.action} <span aria-hidden="true">↘</span></a><a href={'/cv/eren-karakaya-' + lang + '.pdf'} download className="button secondary">{t.cv} ↓</a></div>
    </Reveal>
    <Reveal className="hero-art" delay={0.12}><div className="monogram" aria-hidden="true"><span>E</span><span>K</span><i/></div></Reveal>
    </section>
    <section id="work" className="work"><div className="section-heading"><h2>{t.section}</h2><span>2024 — {new Date().getFullYear()}</span></div>
      <div className="project-grid">{projects.map((project,i) => <Reveal key={project.slug} delay={0.04*i}><article className="project">
        <Visual project={project} lang={lang}/>
        <div className="project-text"><p className="eyebrow">{project[lang].label}</p>
        <h3><Link href={root(lang)+'/work/'+project.slug}>{project[lang].title} <span aria-hidden="true">↗</span></Link></h3>
        <p>{project[lang].blurb}</p><ul className="tags">{project.stack.map(item => <li key={item}>{item}</li>)}</ul></div>
      </article></Reveal>)}</div>
    </section>
    <section id="experience" className="experience"><h2>{t.history}</h2><ul>{history.map(([company,role,en,tr]) => <li key={company}><strong>{company}</strong><span>{lang === 'tr' && role === 'Frontend Intern' ? 'Frontend Stajyeri' : role}</span><time>{lang==='en'?en:tr}</time></li>)}</ul></section>
  </main></Shell>;
}

export function Detail({lang,project}:{lang:Lang;project:Project}) {
  const t = copy[lang], p = project[lang];
  return <Shell lang={lang} slug={project.slug}><main className="case">
    <Link className="back" href={home(lang)+'#work'}>← {t.back}</Link>
    <Reveal><p className="eyebrow">{p.label}</p><h1>{p.title}<span>.</span></h1><p className="lead">{p.blurb}</p></Reveal>
    <div className="case-grid">
      <div>{([[t.problem,p.problem],[t.contribution,p.contribution],[t.result,p.result]]).map(([label,value]) => <section key={label}><h2>{label}</h2><p>{value}</p></section>)}</div>
      <Visual project={project} lang={lang}/>
    </div>
  </main></Shell>;
}
