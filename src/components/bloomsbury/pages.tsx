import { Link } from "@tanstack/react-router";
import { ArrowRight, Compass, ShieldCheck, Waypoints } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Emblem, EnquiryButton } from "./homepage";
import content from "./content.json";
import aboutHero from "@/assets/about-hero.webp.asset.json";
import servicesHero from "@/assets/services-hero.webp.asset.json";
import faqHero from "@/assets/faq-hero.webp.asset.json";
import enquiryBanner from "@/assets/enquiry-banner.webp.asset.json";
import approach from "@/assets/approach-monogram.webp.asset.json";
import rawaid from "@/assets/rawaid-khan-about-portrait.webp.asset.json";
import lily from "@/assets/team-lily-2.webp.asset.json";
import yasmin from "@/assets/team-yasmin.webp.asset.json";
import audience from "@/assets/home-audience-photography.png.asset.json";

export function PageHero({
  title,
  subtitle,
  image,
  alt,
}: {
  title: string;
  subtitle: string;
  image: string;
  alt: string;
}) {
  return (
    <section className="hero page-hero">
      <img
        className="hero-photo"
        src={image}
        alt={alt}
        width={1774}
        height={887}
        fetchPriority="high"
      />
      <div className="hero-content">
        <h1>{title}</h1>
        <p className="page-hero-subtitle">{subtitle}</p>
      </div>
    </section>
  );
}

export function Paragraphs({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="prose">
      {paragraphs.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </div>
  );
}

export function ConversationBanner({
  text = "Tell us briefly what you need help with and whether there is a deadline. Sensitive details can wait until we speak.",
}: {
  text?: string;
}) {
  return (
    <section className="hero closing-banner">
      <img
        className="hero-photo"
        src={enquiryBanner.url}
        alt="A softly lit Bloomsbury entrance beside a quiet garden at dusk"
        width={1774}
        height={887}
        loading="lazy"
      />
      <div className="hero-content">
        <h2 className="section-title">Begin a private conversation</h2>
        <p>{text}</p>
        <div className="hero-actions">
          <EnquiryButton />
        </div>
      </div>
    </section>
  );
}

export function AboutPage() {
  const data = content.about;
  return (
    <main>
      <PageHero
        title={data.title}
        subtitle={data.subtitle}
        image={aboutHero.url}
        alt="A private wood-panelled study overlooking Bloomsbury at dusk"
      />
      <section className="page-editorial founder-editorial">
        <img
          className="page-editorial-photo founder-photo"
          src={rawaid.url}
          alt="Rawaid Khan, Founder and Principal Adviser, beside a tall window in a private study"
          width={1122}
          height={1402}
          loading="lazy"
        />
        <div className="cream-panel page-editorial-copy">
          <Emblem size={30} />
          <h2 className="section-title">Rawaid Khan</h2>
          <p className="adviser-name">Founder and Principal Adviser</p>
          <Paragraphs paragraphs={data.founder} />
        </div>
      </section>
      <section className="page-band team-section">
        <div className="heading-rule">
          <h2>Meet the team</h2>
        </div>
        <div className="team-grid">
          <article className="team-member">
            <img
              src={yasmin.url}
              alt="Yasmin Caan reviewing documents in a warmly lit heritage study"
              width={600}
              height={900}
              loading="lazy"
            />
            <div className="team-copy">
              <h3>Yasmin Caan</h3>
              <p className="team-role">Senior Analyst</p>
              <Paragraphs paragraphs={data.yasmin} />
            </div>
          </article>
          <article className="team-member">
            <img
              src={lily.url}
              alt="Lily Smith beside a sash window in a Bloomsbury interior"
              width={600}
              height={900}
              loading="lazy"
            />
            <div className="team-copy">
              <h3>Lily Smith</h3>
              <p className="team-role">Client Services Lead</p>
              <Paragraphs paragraphs={data.lily} />
            </div>
          </article>
        </div>
      </section>
      <section className="page-editorial approach-section">
        <img
          className="page-editorial-photo"
          src={approach.url}
          alt="The Bloomsbury Consultancy monogram on the glass door of a private office"
          width={1000}
          height={1250}
          loading="lazy"
        />
        <div className="cream-panel page-editorial-copy">
          <h2 className="section-title">How we work</h2>
          <div className="approach-steps">
            {data.approach.map((step, i) => (
              <article key={step.title}>
                <span className="step-number">0{i + 1}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p className="prose">{step.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="page-band professional-section">
        <h2 className="section-title">For professional advisers</h2>
        <Paragraphs paragraphs={data.advisers} />
      </section>
      <ConversationBanner />
    </main>
  );
}

export function ServicePage({ audienceType }: { audienceType: "individuals" | "businesses" }) {
  const data = content.services[audienceType];
  const icons = [Compass, ShieldCheck, Waypoints];
  return (
    <main>
      <PageHero
        title={data.title}
        subtitle={data.subtitle}
        image={servicesHero.url}
        alt="A discreet private consultation room with oak panelling and warm lamplight"
      />
      <section className="cream-panel service-introduction page-band">
        <Emblem size={30} />
        <Paragraphs paragraphs={data.intro} />
        <nav className="service-jumps" aria-label="Services on this page">
          {data.jumpLabels.map((label, i) => (
            <a href={`#service-${i}`} key={label}>
              {label}
              <ArrowRight size={13} />
            </a>
          ))}
        </nav>
      </section>
      {audienceType === "individuals" && (
        <div className="service-audience-image">
          <img
            src={audience.url}
            alt="A stadium, a film production camera and a Bloomsbury townhouse at dusk"
            width={1920}
            height={640}
            loading="lazy"
          />
        </div>
      )}
      <div className="service-detail-list">
        {data.services.map((service, i) => {
          const Icon = icons[i] ?? Compass;
          const [category, title] = service.title.split(" · ");
          return (
            <section
              className={`service-detail page-band ${i === 1 ? "cream-panel" : ""}`}
              id={`service-${i}`}
              key={service.title}
            >
              <div className="service-detail-heading">
                <Icon className="line-icon" size={37} />
                <p className="section-label">{category}</p>
                <h2 className="section-title">{title}</h2>
                <p className="service-fee">{service.fee}</p>
              </div>
              <div className="service-detail-copy">
                <Paragraphs paragraphs={service.paragraphs} />
                <aside className="fictional-example">
                  <h3>{service.exampleTitle}</h3>
                  <p className="prose">{service.example}</p>
                </aside>
              </div>
            </section>
          );
        })}
      </div>
      <section className="cream-panel page-band adviser-guidance">
        <h2 className="section-title">Working with your advisers</h2>
        <p className="prose">{data.advisers}</p>
      </section>
      <ConversationBanner text={data.conversation} />
    </main>
  );
}

export function FAQsPage() {
  return (
    <main>
      <PageHero
        title="FAQs"
        subtitle="Frequently asked questions"
        image={faqHero.url}
        alt="A quiet library with tall bookshelves, a reading chair and warm lamplight"
      />
      <section className="faq-section page-band cream-panel">
        {content.faq.map((group) => (
          <section className="faq-group" key={group.title}>
            <h2 className="section-title">{group.title}</h2>
            <Accordion type="multiple">
              {group.items.map((item) => (
                <AccordionItem key={item.question} value={item.question}>
                  <AccordionTrigger className="faq-question">{item.question}</AccordionTrigger>
                  <AccordionContent className="prose faq-answer">
                    <p>{item.answer}</p>
                    {item.feeLinks && (
                      <div className="fee-links">
                        <Link to="/for-individuals">View individual fees</Link>
                        <span>·</span>
                        <Link to="/for-businesses">View business fees</Link>
                      </div>
                    )}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>
        ))}
      </section>
      <ConversationBanner />
    </main>
  );
}
