import { createFileRoute, notFound } from '@tanstack/react-router';
import { contact, sizeCharts } from '@/lib/site-info';
import { pageIds, pages, type PageId } from '@/lib/pages';
import { useStore } from '@/lib/store';
import { Shell } from '@/components/shell';

const isPage = (value: string): value is PageId => (pageIds as readonly string[]).includes(value);

export const Route = createFileRoute('/info/$page')({
 loader: ({ params }) => {
  if (!isPage(params.page)) throw notFound();
 },
 head: ({ params }) => ({ meta: [{ title: isPage(params.page) ? `${pages[params.page].title.en} — FUSE` : 'FUSE' }] }),
 component: InfoPage,
});

function InfoPage() {
 const { page } = Route.useParams();
 return <Shell>{() => isPage(page) ? <Content id={page} /> : null}</Shell>;
}

function Content({ id }: { id: PageId }) {
 const { t, language } = useStore();
 const page = pages[id];
 const details = [['Business name', contact.businessName], ['Email', contact.email], ['Phone', contact.phone], ['WhatsApp', contact.whatsapp], ['Address', contact.address]].filter(([, value]) => value);
 return <article className="info-page">
  <h1>{page.title[language]}</h1>
  {page.sections.map(section => <section key={section.heading.en}><h2>{section.heading[language]}</h2>{section.text.map(text => <p key={text.en}>{text[language]}</p>)}</section>)}
  {id === 'contact' && (details.length
   ? <dl>{details.map(([label = '', value]) => <div key={label}><dt>{t(label)}</dt><dd>{value}</dd></div>)}</dl>
   : <p>{t('Official contact details have not been published yet.')}</p>)}
  {id === 'size-guide' && ([['WOMEN', sizeCharts.women], ['MEN', sizeCharts.men]] as const).map(([label, rows]) => <section key={label}>
   <h2>{t(label)}</h2>
   <table><thead><tr>{['Size', 'Chest (cm)', 'Waist (cm)', 'Hips (cm)'].map(column => <th key={column} scope="col">{t(column)}</th>)}</tr></thead><tbody>{rows.map(row => <tr key={row.size}><th scope="row">{row.size}</th><td>{row.chest}</td><td>{row.waist}</td><td>{row.hips}</td></tr>)}</tbody></table>
  </section>)}
 </article>;
}
