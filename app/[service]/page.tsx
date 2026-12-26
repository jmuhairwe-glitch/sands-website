import { notFound } from 'next/navigation';
import { servicePages, getServicePage } from '../../lib/service-pages';
import { businessData, directionsUrl, reviewUrl, farmAddress, pageMetadata, siteUrl, whatsappUrl } from '../../lib/site';
import StructuredData from '../components/StructuredData';
import TilapiaBudget from '../components/TilapiaBudget';
import SaturdayTraining from '../components/SaturdayTraining';
import './service.css';

export const dynamicParams = false;
export function generateStaticParams() { return servicePages.map(page => ({ service: page.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ service: string }> }) {
  const page = getServicePage((await params).service);
  return page ? pageMetadata(page.title, page.description, `/${page.slug}`) : {};
}

export default async function ServicePage({ params }: { params: Promise<{ service: string }> }) {
  const page = getServicePage((await params).service);
  if (!page) notFound();
  const url = `${siteUrl}/${page.slug}`;
  return <>
    <StructuredData data={businessData} />
    <StructuredData data={{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'SANDS Fish Farm', item: `${siteUrl}/` },
      { '@type': 'ListItem', position: 2, name: page.label, item: url },
    ] }} />
    <header className="siteHeader">
      <div className="container serviceNav">
        <a className="brand" href="/" aria-label="SANDS Fish Farm home"><img src="/sands-logo.jpeg" alt="SANDS Fish Farm" width="220" height="64" /></a>
        <nav aria-label="Main navigation"><a href="/#services">All services</a><a href="/finance">Farm budget</a><a href="/enquire">Enquiries</a></nav>
        <a className="button primary" href="tel:+256772402924">Call SANDS</a>
      </div>
    </header>
    <main className="servicePage">
      <section className="serviceHero">
        <div className="container serviceHeroGrid">
          <div>
            <nav className="serviceBreadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span>{page.label}</span></nav>
            <p className="eyebrow">SANDS FISH FARM · KANYANYA, KAMPALA</p>
            <h1>{page.heading}</h1><p className="serviceIntro">{page.intro}</p>
            {page.slug === 'fish-farming-training-uganda' ? <div className="heroActions"><a className="button primary" href="#online-training">Request online training</a><a className="button" href="#saturday-training">Choose a Saturday practical</a></div> : <a className="button primary" href={page.enquiry}>{page.action} →</a>}
          </div>
          <aside className="serviceHighlight">
            {page.slug === 'fish-tanks-uganda' && <img className="serviceIllustration" src="/images/tank-rim.webp" width="760" height="448" alt="Illustration of the blue liner folded over a tank rim" />}
            <p className="eyebrow">PLAN YOUR NEXT STEP</p><h2>{page.highlight}</h2><p>{page.highlightNote}</p>
            {page.slug === 'fish-farming-training-uganda' && <figure className="trainingIllustration"><img className="serviceIllustration" src="/images/tank-layout.jpg" width="765" height="1020" alt="Two rows of blue-lined fish tanks under a metal frame" /><figcaption>Tank layout for practical work.</figcaption></figure>}
            <a href="/finance">Explore your farm budget →</a></aside>
        </div>
      </section>
      <div className="container serviceBody">
        <article className="serviceArticle">
          {page.slug === 'fish-farming-uganda' && <TilapiaBudget />}
          {page.slug === 'fish-farming-training-uganda' && <SaturdayTraining />}
          {['fish-farming-training-uganda','fish-feeds-uganda','tilapia-fingerlings-uganda'].includes(page.slug) && <p><a href="/fish-farming-uganda#cost-of-1000-tilapia">See the worked budget for raising 1,000 tilapia</a></p>}
          {page.slug === 'fish-tanks-uganda' && (
            <div className="tankPhotos">
              <figure><img src="/images/tank-layout.jpg" alt="Two rows of round, blue-lined tanks beneath a metal frame" width="765" height="1020" /><figcaption>The tank layout viewed from the front.</figcaption></figure>
              <figure><img src="/images/tank-walkway.jpg" alt="Grated walkway between the two rows of fish tanks" width="765" height="1020" /><figcaption>The central walkway gives access to both rows.</figcaption></figure>
            </div>
          )}
          {page.slug === 'fish-tanks-uganda' && (
            <section aria-labelledby="tank-video-title">
              <h2 id="tank-video-title">Watch a fish tank being assembled</h2>
              <p>See how the base and curved wall panels fit together. The video runs for 1 minute 46 seconds.</p>
              <video className="tankAssemblyVideo" controls playsInline preload="none" poster="/images/tank-assembly.jpg" width="640" height="368" aria-labelledby="tank-video-title">
                <source src="/video/tank-assembly.mp4" type="video/mp4" />
                <a href="/video/tank-assembly.mp4">Open the tank assembly video</a>
              </video>
            </section>
          )}
          {page.prices && <section aria-labelledby="prices-heading"><h2 id="prices-heading">Published prices</h2><div className="servicePrices">{page.prices.map(price => <div className="servicePrice" key={price.label}><h3>{price.label}</h3><strong>{price.price}</strong><p>{price.note}</p></div>)}</div><p className="serviceSmall">Confirm availability, dates and the final quotation before booking or ordering.</p></section>}
          {page.sections.map(section => <section key={section.heading}><h2>{section.heading}</h2>{section.paragraphs?.map(text => <p key={text}>{text}</p>)}{section.bullets && <ul>{section.bullets.map(text => <li key={text}>{text}</li>)}</ul>}</section>)}
          <section className="faqWrap"><h2>Questions before you enquire</h2>{page.questions.map(item => <details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</section>
          <section className="serviceNext"><h2>Talk through your next step</h2><p>Send your location, requirements and preferred date. The farm team will confirm the arrangements.</p><div className="heroActions"><a className="button primary" href={page.enquiry}>{page.action} →</a><a className="serviceTextLink" href={whatsappUrl(`Hello SANDS, I have a question about ${page.label.toLowerCase()}.`)} target="_blank" rel="noreferrer">Ask on WhatsApp</a></div></section>
        </article>
        <aside className="serviceSidebar">
          <section><h2>Visit SANDS</h2><p>{farmAddress}</p><p>Please call before travelling. Visits, training and site assessments require agreed arrangements and may have fees.</p><a href="tel:+256772402924">+256 772 402924</a><a href="mailto:james@sands.co.ug">james@sands.co.ug</a><a href={directionsUrl} target="_blank" rel="noreferrer">Find the farm on Google Maps →</a><p>Visited for training or collected an order? <a href={reviewUrl}>Leave an honest Google review</a></p></section>
          <nav aria-label="Other SANDS services"><h2>Explore SANDS</h2>{servicePages.filter(other => other.slug !== page.slug).map(other => <a key={other.slug} href={`/${other.slug}`}>{other.label} →</a>)}<a href="/finance">Farm-budget simulator →</a></nav>
        </aside>
      </div>
    </main>
    <footer className="footer"><div className="container footerInner"><span>© 2026 SANDS FISH FARM (U) LIMITED.</span><a href="/">SANDS home</a><a href="/enquire">Prices & enquiries</a></div></footer>
  </>;
}
