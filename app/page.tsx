import { businessData, directionsUrl, pageMetadata, reviewUrl } from '../lib/site';
import { servicePages } from '../lib/service-pages';
import StructuredData from './components/StructuredData';

export const metadata = pageMetadata(
  'Fish Farming in Uganda | Fingerlings & Training | SANDS',
  'SANDS Fish Farm in Kampala: catfish and tilapia fingerlings, practical training, customised floating and sinking feeds, and fish-farming tank systems.'
);

const whatsapp = (message: string) => `https://wa.me/256756188061?text=${encodeURIComponent(message)}`;
const fingerlings = "/enquire?topic=Fingerlings";
const training = "/enquire?topic=Training";
const visit = whatsapp("Hello SANDS, I found you on sands.co.ug and would like to arrange a farm visit. Preferred date: __. Number of visitors: __. Purpose: __. Please confirm availability, any fees and directions.");


const services = [
  { icon: "🐟", title: "Catfish Fingerlings", text: "Plan your next catfish stocking. View the published price, order requirements and collection information.", href: '/catfish-fingerlings-uganda', action: 'Catfish sizes & orders' },
  { icon: "🐟", title: "Tilapia Fingerlings", text: "Discuss the batch, fish size and quantity that suit your pond or tank, with availability confirmed before ordering.", href: '/tilapia-fingerlings-uganda', action: 'Tilapia sizes & orders' },
  { icon: "💧", title: "Fish Tanks & RAS Systems", text: "Discuss tanks, circulation and filtration for your available space, water source and production goals.", href: '/fish-tanks-uganda', action: 'Plan a tank system' },
  { icon: "🌾", title: "Customised Fish Feeds", text: "Floating and sinking feeds customised to your species, growth stage and requirements. Confirm the specification and price with SANDS.", href: '/fish-feeds-uganda', action: 'Feed types & guide prices' },
  { icon: "👥", title: "Practical Fish-Farming Training", text: "Compare live online, one-day practical and residential courses, then request a suitable date.", href: '/fish-farming-training-uganda', action: 'Courses & training fees' },
  { icon: "📈", title: "Start or Improve Your Farm", text: "Work through the water, space, equipment, fish and feed budget for your own fish-farming project.", href: '/fish-farming-uganda', action: 'Explore the planning guide' },
];

export default function Home() {
  return (
    <main>
      <StructuredData data={businessData} />
      <StructuredData data={{ '@context': 'https://schema.org', '@type': 'WebSite', '@id': 'https://sands.co.ug/#website', name: 'SANDS Fish Farm', url: 'https://sands.co.ug/', publisher: { '@id': 'https://sands.co.ug/#farm' } }} />
      <header className="siteHeader">
        <div className="container navWrap">
          <a className="brand" href="#home" aria-label="SANDS Fish Farm home">
            <img src="/sands-logo.jpeg" alt="SANDS beyond the horizon logo" />
          </a>
          <nav className="nav" aria-label="Main navigation">
            <a href="#home">Home</a>
            <a href="#about">About Us</a>
            <a href="#services">Our Services</a>
            <a href="/fish-farming-training-uganda">Training</a>
            <a href="/enquire">Prices & enquiries</a><a href="/finance">Farm simulator</a><a href="#contact">Contact</a>
          </nav>
          <a className="button primary topButton"
             href="https://wa.me/256756188061"
             target="_blank" rel="noreferrer">
            WhatsApp Us
          </a>
        </div>
      </header>

      <section id="home" className="hero">
        <div className="heroOverlay" />
        <div className="container heroContent">
          <p className="eyebrow">SANDS FISH FARM (U) LIMITED</p>
          <h1>
            Fingerlings. Training.<br />
            <span>Fish farming in Uganda.</span>
          </h1>
          <p className="heroText">
            Planning to stock your pond, start fish farming or improve your tank system? Talk to SANDS Fish Farm in Kanyanya, Kampala about your next step.
          </p>
          <div className="heroActions">
            <a className="button primary" href={fingerlings} target="_blank" rel="noreferrer">Enquire about fingerlings</a>
            <a className="button outline" href="/finance">Calculate my farm budget</a>
            <a className="button outline"
               href="#training">
              Explore training
            </a>
          </div>
          <p className="heroLocation">Plot 3A, Drake Lane, Kanyanya · Off Bahai Road, Kampala</p>
        </div>
      </section>

      <section id="services" className="section services">
        <div className="container">
          <div className="sectionHeading">
            <div>
              <p className="eyebrow blue">OUR SERVICES</p>
              <h2>What can we help you with?</h2>
            </div>
          </div>
          <div className="serviceGrid">
            {services.map((service) => (
              <article className="serviceCard" key={service.title}>
                {service.href === '/fish-tanks-uganda'
                  ? <img className="tankCardPhoto" src="/images/tank-overview.webp" alt="Illustration of a modular fish tank installation" loading="lazy" width="760" height="448" />
                  : <div className="serviceIcon" aria-hidden="true">{service.icon}</div>}
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <a className="serviceLink" href={service.href}>{service.action} →</a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="section about">
        <div className="container aboutGrid">
          <div>
            <p className="eyebrow blue">ABOUT SANDS</p>
            <h2>Growing a Food-Secure Uganda Through Aquaculture</h2>
            <p>
              SANDS FISH FARM (U) LIMITED is a Kampala-based aquaculture enterprise focused on
              sustainable fish production, hatchery operations, modern tank and recirculating systems,
              feed development and farmer training.
            </p>
            <p>
              We are committed to producing healthy fish, building local capacity and promoting
              practical, affordable solutions that make aquaculture work for farmers, communities
              and the environment.
            </p>
            <p>Ask about table-fish availability and grow-out planning. We also explore agricultural uses for fish-farm wastewater and solids.</p>
            <a className="button primary" href="#contact">Get in Touch →</a>
          </div>
          <div className="aboutPanel">
            <div className="waterMark">SANDS</div>
            <blockquote>“Beyond the Horizon for a Healthier, More Food-Secure Africa.”</blockquote>
            <strong>SANDS FISH FARM (U) LIMITED</strong>
          </div>
        </div>
      </section>

      <section id="training" className="section trainingSection">
        <div className="container aboutGrid">
          <div>
            <p className="eyebrow blue">PRACTICAL FISH-FARMING TRAINING</p>
            <h2>Come with questions about your farm.</h2>
            <p>Whether you are starting out or already keeping fish, tell us what you want to learn. We can discuss a session around your experience and farming plans.</p>
            <ul className="topicList">
              <li>Preparing ponds or tanks and planning your stocking</li>
              <li>Feeding, grading and keeping farm records</li>
              <li>Water quality, filtration and everyday tank management</li>
              <li>Hatchery and fingerling management</li>
            </ul>
            <p>Live online: UGX 50,000 per person for 90 minutes. One day at the farm: UGX 100,000 per person or UGX 350,000 for 4–10 people. Two weeks: UGX 1,400,000 per person or UGX 4,900,000 for 4–10, including meals and accommodation. Two-month hatchery training: UGX 5,000,000 plus operational costs. Choose a preferred date; we confirm availability before booking.</p>
            <a className="button primary" href={training} target="_blank" rel="noreferrer">View prices & choose a date</a>
          </div>
          <aside className="visitPanel">
            <p className="eyebrow blue">VISIT SANDS IN KANYANYA</p>
            <h3>See the farm. Discuss your plans.</h3>
            <p>Find us at Plot 3A, Drake Lane, Kanyanya, off Bahai Road, Kampala.</p>
            <p>Contact us before travelling so we can confirm a suitable time, arrangements and any applicable visit fees.</p>
            <div className="visitActions">
              <a className="button primary" href={visit} target="_blank" rel="noreferrer">Arrange a farm visit</a>
              <a className="serviceLink" href={directionsUrl} target="_blank" rel="noreferrer">Find SANDS on Google Maps →</a>
            </div>
          </aside>
        </div>
      </section>

      <section className="section services" aria-labelledby="questions-title">
        <div className="container faqWrap">
          <p className="eyebrow blue">BEFORE YOU ORDER OR VISIT</p>
          <h2 id="questions-title">Common questions</h2>
          <details><summary>How do I order fingerlings?</summary><p>Catfish and tilapia fingerlings cost UGX 500 each, regardless of collection stage. Use our enquiry page to calculate a total and request your stocking date. Sizes, availability and transport are confirmed before ordering.</p></details>
          <details><summary>Can you help me plan a tank system?</summary><p>Tell us your location, available space, water source and intended production scale. Photos and measurements will help us discuss your requirements and the next steps for an assessment or quotation.</p></details>
          <details><summary>Can I visit without booking?</summary><p>Please call or WhatsApp first to confirm visiting arrangements and a suitable time with the farm team.</p></details>
          <details><summary>How much is training?</summary><p>Live online training is UGX 50,000 per person. One-day training at the farm is UGX 100,000 per person or UGX 350,000 for 4–10 people. Use our enquiry page to compare all courses, calculate your group total and request a date.</p></details>
        </div>
      </section>

      <section id="contact" className="section contact">
        <div className="container contactGrid">
          <div className="contactBrand">
            <img src="/sands-logo.jpeg" alt="SANDS logo" />
          </div>
          <div>
            <p className="eyebrow blue">GET IN TOUCH</p>
            <h2>Talk to SANDS</h2>
            <p><strong>Phone:</strong> <a href="tel:+256772402924">+256 772 402924</a></p>
            <p><strong>WhatsApp:</strong> <a href="https://wa.me/256756188061" target="_blank" rel="noreferrer">+256 756 188061</a></p>
            <p><strong>Email:</strong> <a href="mailto:james@sands.co.ug">james@sands.co.ug</a></p>
            <p><strong>Location:</strong> Plot 3A, Drake Lane, Kanyanya, off Bahai Road, Kampala, Uganda</p>
          </div>
          <div className="contactCta"><p>Have you trained with us or collected an order? <a href={reviewUrl}>Share your experience on Google.</a></p>
            <h3>Ready to talk fish farming?</h3>
            <p>Tell us what you need, your location and your preferred date. Our team will confirm the next steps.</p>
            <a className="button primary"
               href="https://wa.me/256756188061"
               target="_blank" rel="noreferrer">
              Open WhatsApp
            </a>
          </div>
        </div>
      </section>

      <div className="mobileContact" aria-label="Contact SANDS">
        <a href="tel:+256772402924">Call SANDS</a>
        <a href="/enquire" target="_blank" rel="noreferrer">Prices & enquiries</a>
      </div>
      <footer className="footer">
        <nav className="container footerServices" aria-label="SANDS services">{servicePages.map(page => <a key={page.slug} href={`/${page.slug}`}>{page.label}</a>)}</nav>
        <div className="container footerInner">
          <span>© 2026 SANDS FISH FARM (U) LIMITED. All rights reserved.</span>
          <span>Better fish. Smarter farming.</span>
          <a href="/feeding">Private feeding records</a>
        </div>
      </footer>
    </main>
  );
}
