import { createFileRoute, notFound } from '@tanstack/react-router';
import { contact, sizeChart } from '@/lib/site-info';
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
  {id === 'size-guide' && (sizeChart.length
   ? <table><thead><tr>{['Size', 'Chest (cm)', 'Waist (cm)', 'Hips (cm)'].map(label => <th key={label} scope="col">{t(label)}</th>)}</tr></thead><tbody>{sizeChart.map(row => <tr key={row.size}><th scope="row">{row.size}</th><td>{row.chest}</td><td>{row.waist}</td><td>{row.hips}</td></tr>)}</tbody></table>
   : <p>{t('The measurements for each size have not been published yet.')}</p>)}
 </article>;
}
