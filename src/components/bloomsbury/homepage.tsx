import { useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import {
  ArrowRight,
  BriefcaseBusiness,
  Compass,
  Menu,
  ShieldCheck,
  UserRound,
  Waypoints,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import hero from "@/assets/home-bloomsbury-streetscape.png.asset.json";
import audience from "@/assets/home-audience-photography.png.asset.json";
import lily from "@/assets/team-lily.webp.asset.json";
import fireplace from "@/assets/traditional-fireplace.webp.asset.json";
import rawaid from "@/assets/rawaid-khan-home-portrait.png.asset.json";
import meeting from "@/assets/private-meeting-room.webp.asset.json";
import monogram from "@/assets/bloomsbury-monogram.png.asset.json";
import lockup from "@/assets/bloomsbury-logo-lockup.png.asset.json";
import logoMark from "@/assets/bloomsbury-logo-mark.png.asset.json";
import logoWordmark from "@/assets/bloomsbury-logo-wordmark.png.asset.json";

const email = "mailto:enquiries@bloomsburyconsultancy.com";
const pages = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "For Individuals", to: "/for-individuals" },
  { label: "For Businesses", to: "/for-businesses" },
  { label: "FAQs", to: "/faqs" },
] as const;

export function Emblem({ size = 35 }: { size?: number }) {
  return (
    <img
      className="emblem"
      src={monogram.url}
      width={size}
      height={Math.round(size * 0.85)}
      alt=""
      aria-hidden="true"
    />
  );
}
function Wordmark() {
  return (
    <Link to="/" className="wordmark" aria-label="Bloomsbury Consultancy home">
      <img
        className="wordmark-mark"
        src={logoMark.url}
        width={585}
        height={784}
        alt=""
        aria-hidden="true"
      />
      <img
        className="wordmark-type"
        src={logoWordmark.url}
        width={914}
        height={135}
        alt=""
        aria-hidden="true"
      />
      <span className="sr-only">Bloomsbury Consultancy</span>
    </Link>
  );
}
export function FutureLink({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const destination = {
    "Explore advice for individuals": "/for-individuals",
    "Explore advice for businesses": "/for-businesses",
    "About Rawaid and the team": "/about",
  } as const;
  const label = Array.isArray(children) ? children[0] : children;
  const to =
    typeof label === "string" ? destination[label.trim() as keyof typeof destination] : undefined;
  if (to)
    return (
      <Link to={to} className={className}>
        {children}
      </Link>
    );
  return (
    <span
      role="link"
      aria-disabled="true"
      tabIndex={0}
      className={`future-link ${className}`}
      title="Page not yet available"
    >
      {children}
    </span>
  );
}
export function EnquiryButton({ outline = false }: { outline?: boolean }) {
  return (
    <Button variant={outline ? "editorialOutline" : "editorial"} asChild>
      <Link to="/make-an-enquiry">
        Make an Enquiry <ArrowRight size={13} />
      </Link>
    </Button>
  );
}
export function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  return (
    <>
      <header className="site-header">
        <Wordmark />
        <nav className="desktop-nav" aria-label="Main navigation">
          {pages.map((page) => (
            <Link
              key={page.to}
              to={page.to}
              className={`nav-item ${pathname === page.to ? "active" : ""}`}
              aria-current={pathname === page.to ? "page" : undefined}
            >
              {page.label}
            </Link>
          ))}
        </nav>
        <div className="header-enquiry">
          <EnquiryButton outline />
        </div>
        <Button
          className="menu-toggle"
          variant="ghost"
          size="icon"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="line-icon" /> : <Menu className="line-icon" />}
        </Button>
      </header>
      {open && (
        <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
          {pages.map((page) => (
            <Link
              key={page.to}
              to={page.to}
              className={`nav-item ${pathname === page.to ? "active" : ""}`}
              onClick={() => setOpen(false)}
            >
              {page.label}
            </Link>
          ))}
          <div>
            <Button variant="editorialOutline" asChild>
              <Link to="/make-an-enquiry" onClick={() => setOpen(false)}>
                Make an Enquiry <ArrowRight size={13} />
              </Link>
            </Button>
          </div>
        </nav>
      )}
    </>
  );
}
export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <img
        className="hero-photo"
        src={hero.url}
        alt="A quiet Bloomsbury square at dusk, with warmly lit windows along a curved street"
        fetchPriority="high"
        width={1774}
        height={887}
      />
      <div className="hero-content">
        <h1 id="hero-title">
          Private counsel for
          <br />
          the decisions
          <br />
          that matter.
        </h1>
        <p>
          Independent strategic advice for individuals and businesses facing serious allegations,
          investigations and disputes.
        </p>
        <div className="hero-actions">
          <Button variant="editorial" asChild>
            <Link to="/for-individuals">
              For Individuals <ArrowRight />
            </Link>
          </Button>
          <Button variant="editorialOutline" asChild>
            <Link to="/for-businesses">
              For Businesses <ArrowRight />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
export function WhoWeAre() {
  return (
    <section className="editorial-intro" aria-labelledby="who-we-are">
      <img
        className="editorial-photo intro-photo"
        src={lily.url}
        alt="A person in dark tailoring standing at a tall sash window in a warmly lit room"
        loading="lazy"
        width={600}
        height={900}
      />
      <div className="cream-panel intro-copy">
        <Emblem size={27} />
        <h2 id="who-we-are" className="section-title">
          Who we are
        </h2>
        <div className="prose">
          <p>
            Bloomsbury Consultancy is an independent, founder-led advisory practice for individuals
            and businesses. We help you make difficult decisions when a sensitive matter could
            affect your career, reputation, business or private affairs.
          </p>
          <p>
            You may need to act before all the facts are clear or weigh advice that points in
            different directions. We bring the facts and advice together, explain what each option
            could mean for you and recommend what to do first.
          </p>
        </div>
      </div>
      <img
        className="editorial-photo"
        src={fireplace.url}
        alt="A traditional stone fireplace surrounded by dark wood and books"
        loading="lazy"
        width={764}
        height={1024}
      />
    </section>
  );
}
function SectionHeading({ children, id }: { children: string; id: string }) {
  return (
    <div className="heading-rule">
      <h2 id={id}>{children}</h2>
    </div>
  );
}
export function WhoWeHelp() {
  return (
    <section className="help-section" aria-labelledby="who-we-help">
      <SectionHeading id="who-we-help">Who we help</SectionHeading>
      <div className="audience-band">
        <img
          src={audience.url}
          alt="A floodlit stadium at dusk, a film camera trained on a lit room and a townhouse with glowing windows"
          loading="lazy"
          width={1920}
          height={640}
        />
      </div>
      <div className="audience-grid">
        <article className="advisory-card audience-card">
          <UserRound className="line-icon" size={33} />
          <div className="min-w-0">
            <h3>Individuals</h3>
            <p>
              We advise athletes, creators and other public figures. You might be preparing for a
              disciplinary meeting, deciding what to tell a sponsor about an allegation or checking
              whether a new brand deal conflicts with an existing agreement.
            </p>
            <FutureLink className="editorial-link">
              Explore advice for individuals <ArrowRight size={13} />
            </FutureLink>
          </div>
        </article>
        <article className="advisory-card audience-card">
          <BriefcaseBusiness className="line-icon" size={33} />
          <div className="min-w-0">
            <h3>Businesses</h3>
            <p>
              We advise business owners and leadership teams in the UK and overseas. You might be
              responding to suspected fraud or misconduct, deciding what to do when an overseas
              partner withholds payment or checking whether supplier payments have the required
              approvals.
            </p>
            <FutureLink className="editorial-link">
              Explore advice for businesses <ArrowRight size={13} />
            </FutureLink>
          </div>
        </article>
      </div>
    </section>
  );
}
const services = [
  {
    title: "Prevention",
    subtitle: "Identify risks early",
    icon: ShieldCheck,
    text: "A Private Affairs Review looks across your personal, professional and commercial affairs to identify what needs attention. A Compliance & Controls Review tests whether an agreed business procedure is being followed. We explain what we find and recommend what to address first.",
  },
  {
    title: "Response",
    subtitle: "See a serious matter through",
    icon: Compass,
    text: "When an allegation, investigation or dispute arises, we help you decide what to do first. We stay with you through to resolution within the scope we agree with you. With your authority, we work alongside your solicitor and other specialists.",
  },
  {
    title: "Continuity",
    subtitle: "Keep an adviser close",
    icon: Waypoints,
    text: "Retain Bloomsbury for independent advice from someone who knows your circumstances. We keep track of agreed priorities and commitments, flag decisions before deadlines approach and help you follow through.",
  },
];
export function HowWeHelp() {
  return (
    <section className="help-section services-section" aria-labelledby="how-we-help">
      <SectionHeading id="how-we-help">How we help</SectionHeading>
      <div className="services-grid">
        {services.map(({ title, subtitle, icon: Icon, text }) => (
          <article key={title} className="advisory-card service-card">
            <Icon size={34} className="line-icon" />
            <h3>
              {title}
              <span className="service-subtitle">· {subtitle}</span>
            </h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
export function MeetYourAdviser() {
  return (
    <section className="adviser-section" aria-labelledby="meet-your-adviser">
      <img
        className="editorial-photo"
        src={rawaid.url}
        alt="Rawaid Khan, Founder and Principal Adviser, seated in a wood-panelled room"
        loading="lazy"
        width={1121}
        height={1403}
      />
      <div className="cream-panel adviser-copy">
        <h2 className="section-title" id="meet-your-adviser">
          Meet your adviser
        </h2>
        <p className="adviser-name">Rawaid Khan · Founder and Principal Adviser</p>
        <div className="prose">
          <p>
            Rawaid Khan is a former barrister with a decade of experience in criminal advocacy,
            international criminal law and legal work for the United Nations.
          </p>
          <p>
            He founded Bloomsbury Consultancy to help clients weigh the wider consequences of a
            difficult decision. His experience informs how he approaches each matter: examine the
            evidence carefully, be clear about what remains uncertain and focus on the decision the
            client needs to make.
          </p>
          <p>
            Rawaid leads or directly oversees each engagement. Before work begins, we agree the
            scope, responsibilities and fees with you.
          </p>
        </div>
        <FutureLink className="editorial-link">
          About Rawaid and the team <ArrowRight size={13} />
        </FutureLink>
      </div>
    </section>
  );
}
export function PrivateConversation() {
  return (
    <section className="conversation-section" aria-labelledby="private-conversation">
      <div className="cream-panel conversation-copy">
        <h2 className="section-title" id="private-conversation">
          Begin a private conversation
        </h2>
        <p className="prose">
          Tell us briefly what you need help with and whether there is a deadline. Sensitive details
          can wait until we speak.
        </p>
        <EnquiryButton />
      </div>
      <img
        className="editorial-photo"
        src={meeting.url}
        alt="An intimate private meeting room with oak panelling and tall sunlit windows"
        loading="lazy"
        width={652}
        height={1199}
      />
    </section>
  );
}
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <Link to="/" className="footer-logo" aria-label="Bloomsbury Consultancy home">
          <img
            src={lockup.url}
            width={92}
            height={98}
            alt="Bloomsbury Consultancy"
            loading="lazy"
          />
        </Link>
        <nav className="footer-links" aria-label="Footer navigation">
          {pages.map((page) => (
            <Link className="nav-item" key={page.to} to={page.to}>
              {page.label}
            </Link>
          ))}
          <Link className="nav-item" to="/make-an-enquiry">
            Make an Enquiry
          </Link>
        </nav>
      </div>
      <div className="footer-contact">
        <a className="footer-email" href={email}>
          enquiries@bloomsburyconsultancy.com
        </a>
        <div className="footer-socials">
          <FutureLink>LinkedIn</FutureLink>
          <FutureLink>Instagram</FutureLink>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Bloomsbury Consultancy</span>
        <FutureLink>Privacy Notice</FutureLink>
      </div>
    </footer>
  );
}
export function Homepage() {
  return (
    <>
      <main>
        <Hero />
        <WhoWeAre />
        <WhoWeHelp />
        <HowWeHelp />
        <MeetYourAdviser />
        <PrivateConversation />
      </main>
    </>
  );
}
