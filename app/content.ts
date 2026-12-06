export const langs = ['en', 'tr'] as const;
export type Lang = typeof langs[number];
export const isLang = (lang: string): lang is Lang => langs.some(value => value === lang);
export const root = (lang: Lang) => lang === 'en' ? '' : '/tr';
export const links = { github: 'https://github.com/ErenKarakaya01', linkedin: 'https://www.linkedin.com/in/sprinkai/' };

export const projects = [
  {
    slug: 'live-orders', kind: 'pos', stack: ['React', 'TypeScript', 'SSE'],
    en: {title: 'Live order board', label: 'Paket Master', blurb: 'A dispatch board that stays current as orders move through the kitchen.', problem: 'Restaurant operators need a current picture of incoming orders before they can act on them. A live connection alone doesn’t cover page loads or dropped connections.', contribution: 'I worked on the POS board’s initial snapshot, Server-Sent Events update flow and a polling fallback when the stream is unavailable.', result: 'The implementation covers initial load, live updates and a fallback path. The interactive example uses fictional orders.'},
    tr: {title: 'Canlı sipariş ekranı', label: 'Paket Master', blurb: 'Siparişler mutfakta ilerlerken güncel kalan bir operasyon ekranı.', problem: 'Restoran ekibinin harekete geçebilmesi için bekleyen siparişleri güncel olarak görmesi gerekir. Canlı bağlantı tek başına ilk yüklemeyi veya bağlantı kopmasını çözmez.', contribution: 'POS ekranının ilk sipariş listesi, Server-Sent Events güncellemeleri ve bağlantı koptuğunda sorgulamaya dönen akış üzerinde çalıştım.', result: 'Geliştirme, ilk yüklemeyi, canlı güncellemeleri ve yedek akışı kapsıyor. İnteraktif örnek temsili siparişler kullanıyor.'},
  },
  {
    slug: 'reporting-performance', kind: 'report', stack: ['Python', 'Django', 'PostgreSQL'],
    en: {title: 'Faster reporting queries', label: 'Paket Master', blurb: 'Improving an hourly reporting query while preserving its output.', problem: 'An hourly report needed the latest status for each integration. The existing query did more sorting than necessary to find it.', contribution: 'I rewrote the lookup to use an existing PostgreSQL index and compared the old and new results on the same read-only replica snapshot.', result: 'The sampled reports returned matching results and the rewritten query ran faster in that comparison. The visual illustrates the two lookup approaches.'},
    tr: {title: 'Daha hızlı rapor sorguları', label: 'Paket Master', blurb: 'Saatlik rapor sorgusunu sonuçlarını koruyarak hızlandırma.', problem: 'Saatlik rapor her entegrasyonun son durumuna ihtiyaç duyuyordu. Mevcut sorgu bu kaydı bulmak için gereğinden fazla sıralama yapıyordu.', contribution: 'Sorguyu mevcut PostgreSQL indeksini kullanacak şekilde yeniden yazdım ve eski ve yeni sonuçları aynı salt okunur replika görüntüsünde karşılaştırdım.', result: 'Örnek raporlarda sonuçlar eşleşti ve yeni sorgu karşılaştırmada daha hızlı çalıştı. Görsel iki arama yaklaşımını temsil ediyor.'},
  },
  {
    slug: 'quizmodeon', kind: 'quiz', stack: ['React', 'Node.js', 'Socket.IO'],
    en: {title: 'Real-time quiz gameplay', label: 'Quizmodeon · Codemodeon', blurb: 'Rebuilding the play experience for live events.', problem: 'A live quiz moves through joining, answering, scoring and the next round. Participants need to see where they are while the host moves the game forward.', contribution: 'I redesigned the React gameplay frontend and worked on Node.js services and meeting platform integrations.', result: 'The project brought together a rewritten play frontend and event platform integrations. The sample round below is an illustration.'},
    tr: {title: 'Canlı quiz deneyimi', label: 'Quizmodeon · Codemodeon', blurb: 'Canlı etkinliklerde oyun arayüzünü yeniden tasarlama.', problem: 'Canlı quizde katılım, soru, puan ve sıradaki tur birbirini izler. Katılımcıların sunucu oyunu ilerletirken hangi aşamada olduklarını görebilmeleri gerekir.', contribution: 'React oynama arayüzünü yeniden tasarladım. Node.js servisleri ve toplantı platformu entegrasyonlarına katkı verdim.', result: 'Proje yeniden yazılan oynama arayüzünü ve etkinlik platformu entegrasyonlarını bir araya getirdi. Aşağıdaki tur temsili bir örnek.'},
  },
] as const;

export const copy = {
  en: { work:'Work', experience:'Experience', contact:'Contact', location:'Eskişehir, Türkiye', role:'Fullstack Developer', lead:'Real-time interfaces, delivery integrations and data systems. I build across React, Next.js and Django.', action:'Explore my work', cv:'Download CV', section:'Selected work', history:'Experience', back:'All work', synthetic:'Interactive demo · fictional data', problem:'Problem', contribution:'My contribution', result:'Result', next:'Next order update', received:'Received', preparing:'Preparing', ready:'Ready', order:'Order', joined:'Participants connected', round:'Round 03', score:'Round complete', index:'Indexed lookup', scan:'Sort prior events', match:'Latest matching event', about:'Get in touch', footer:'Find me on LinkedIn or explore my code on GitHub.', language:'Türkçe'},
  tr: { work:'Projeler', experience:'Deneyim', contact:'İletişim', location:'Eskişehir, Türkiye', role:'Fullstack Developer', lead:'Gerçek zamanlı arayüzler, sipariş entegrasyonları ve veri sistemleri. React, Next.js ve Django ile uçtan uca ürün geliştiriyorum.', action:'Projeleri incele', cv:'CV indir', section:'Seçili projeler', history:'Deneyim', back:'Tüm projeler', synthetic:'İnteraktif demo · temsili veri', problem:'Problem', contribution:'Katkım', result:'Sonuç', next:'Sonraki sipariş güncellemesi', received:'Yeni', preparing:'Hazırlanıyor', ready:'Hazır', order:'Sipariş', joined:'Katılımcılar bağlandı', round:'Tur 03', score:'Tur tamamlandı', index:'İndeksli arama', scan:'Geçmiş olayları sırala', match:'En güncel kayıt', about:'İletişime geç', footer:'LinkedIn’de bana ulaşabilir veya GitHub’da kodumu inceleyebilirsin.', language:'English'},
} as const;

export const history = [
  ['Mizanplus Kitchens', 'Fullstack Developer', 'Mar 2025 – Present', 'Mart 2025 – Devam ediyor'],
  ['Leagle', 'Fullstack Developer', 'Jan – Mar 2025', 'Ocak – Mart 2025'],
  ['Codemodeon', 'Fullstack Developer', 'Feb 2024 – Jan 2025', 'Şubat 2024 – Ocak 2025'],
  ['Jotform', 'Frontend Intern', 'Aug – Sep 2022', 'Ağustos – Eylül 2022'],
  ['Doğal Zeka', 'Fullstack Web Developer', 'Mar – Aug 2022', 'Mart – Ağustos 2022'],
] as const;
