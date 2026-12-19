import Image from "next/image";
import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { getSubjectColor } from "@/lib/utils";
import Logo from "@/components/Logo";
import ScrollProgress from "./ScrollProgress";
import FeatureBento from "./FeatureBento";
import LandingHero from "./LandingHero";
import Reveal from "./Reveal";
import SessionDemo from "./SessionDemo";
import SubjectExplorer from "./SubjectExplorer";
import { subjectShowcase, type LandingCompanion } from "./data";

interface LandingProps {
  companions: LandingCompanion[];
}

const steps = [
  {
    n: "01",
    title: "Build your companion",
    body: "Name it, pick a subject and topic, then choose its voice, personality and session length.",
    href: "/companions/new",
    cta: "Open the builder",
  },
  {
    n: "02",
    title: "Start talking",
    body: "Press start and have a real conversation. Ask anything, go deeper, or slow down any time.",
    href: "/companions",
    cta: "Pick a companion",
  },
  {
    n: "03",
    title: "Watch yourself grow",
    body: "Completed sessions land in My Journey so you can revisit lessons and keep your streak going.",
    href: "/my-journey",
    cta: "See My Journey",
  },
];

const plans = [
  {
    name: "Starter",
    tag: "Get going",
    limit: "Up to 3 companions",
    points: ["Live voice lessons", "All 6 subjects", "Session history"],
  },
  {
    name: "Growth",
    tag: "Most popular",
    limit: "Up to 10 companions",
    points: ["Everything in Starter", "More companions for more topics", "Ideal for regular learners"],
    featured: true,
  },
  {
    name: "Pro",
    tag: "No limits",
    limit: "Unlimited companions",
    points: ["Everything in Growth", "Build a companion for every topic", "Best for power learners"],
  },
];

const faqs = [
  {
    q: "What is an AI learning companion?",
    a: "It's a voice tutor you design yourself. You choose the subject, the topic, the voice and the teaching style, then learn by talking to it in real time.",
  },
  {
    q: "Do I need to type anything?",
    a: "No. Sessions are fully spoken: just allow microphone access, press Start Session, and talk. A live transcript appears as you go.",
  },
  {
    q: "Which subjects can I learn?",
    a: "Maths, coding, science, language, history and economics, and within each you can set any topic you like.",
  },
  {
    q: "Can I see my past lessons?",
    a: "Yes. Every completed session is saved to My Journey, along with the companions you've created.",
  },
  {
    q: "How many companions can I create?",
    a: "It depends on your plan: from 3 companions on the starter tier up to unlimited on Pro. You can compare plans at any time.",
  },
];

const Landing = ({ companions }: LandingProps) => {
  const featured = companions.slice(0, 3);

  return (
    <main className="lp-root">
      <ScrollProgress />
      <LandingHero />

      {/* Subject marquee */}
      <section className="lp-marquee" aria-label="Subjects">
        <div className="lp-marquee-track">
          {[...subjectShowcase, ...subjectShowcase, ...subjectShowcase, ...subjectShowcase].map((s, i) => (
            <span key={`${s.key}-${i}`} className="lp-marquee-item" aria-hidden={i >= subjectShowcase.length}>
              <span className="lp-marquee-icon" style={{ backgroundColor: s.color }}>
                <Image src={`/icons/${s.key}.svg`} alt="" width={16} height={16} />
              </span>
              {s.label}
              <span className="lp-marquee-sep" aria-hidden="true">✦</span>
            </span>
          ))}
        </div>
      </section>

      {/* Subject explorer */}
      <section className="lp-section" id="subjects">
        <div className="lp-container">
          <Reveal className="lp-section-head">
            <p className="lp-eyebrow">Explore subjects</p>
            <h2 className="lp-h2">
              Pick a subject. <span className="lp-serif lp-gradient-text">Meet your tutor.</span>
            </h2>
            <p className="lp-lead">
              Every companion has its own personality and teaching style. Choose a
              subject to see how a lesson might begin.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <SubjectExplorer companions={companions} />
          </Reveal>
        </div>
      </section>

      {/* Dark session showcase */}
      <section className="lp-dark" id="how-it-feels">
        <div className="lp-dark-glow" aria-hidden="true" />
        <div className="lp-container lp-dark-inner">
          <Reveal className="lp-dark-copy">
            <p className="lp-eyebrow lp-eyebrow-light">The experience</p>
            <h2 className="lp-h2 lp-h2-light">
              A lesson that feels like a <span className="lp-serif lp-gold-text">conversation.</span>
            </h2>
            <p className="lp-lead lp-lead-light">
              No slides, no walls of text. Your companion listens, explains, checks
              your understanding and adapts, all through your voice.
            </p>
            <ul className="lp-dark-list">
              <li><span>◉</span> Speaks and listens in real time</li>
              <li><span>◉</span> Live transcript of the whole conversation</li>
              <li><span>◉</span> Mute, resume or end whenever you like</li>
            </ul>
            <Link href="/companions" className="lp-btn lp-btn-gold">
              Start a session
            </Link>
          </Reveal>
          <Reveal delay={150}>
            <SessionDemo />
          </Reveal>
        </div>
      </section>

      {/* Features */}
      <section className="lp-section" id="features">
        <div className="lp-container">
          <Reveal className="lp-section-head">
            <p className="lp-eyebrow">Why EduVoice</p>
            <h2 className="lp-h2">
              Everything you need to <span className="lp-serif lp-gradient-text">learn out loud.</span>
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <FeatureBento />
          </Reveal>
        </div>
      </section>

      {/* How it works */}
      <section className="lp-section lp-section-tint" id="how-it-works">
        <div className="lp-container">
          <Reveal className="lp-section-head">
            <p className="lp-eyebrow">How it works</p>
            <h2 className="lp-h2">
              From idea to lesson in <span className="lp-serif lp-gradient-text">three steps.</span>
            </h2>
          </Reveal>
          <ol className="lp-steps">
            {steps.map((step, i) => (
              <Reveal as="li" key={step.n} delay={i * 120} className="lp-step">
                <span className="lp-step-n">{step.n}</span>
                <h3 className="lp-step-title">{step.title}</h3>
                <p className="lp-step-body">{step.body}</p>
                <Link href={step.href} className="lp-link-arrow">
                  {step.cta} →
                </Link>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Live companions from the library */}
      {featured.length > 0 && (
        <section className="lp-section" id="library">
          <div className="lp-container">
            <Reveal className="lp-section-head lp-section-head-row">
              <div>
                <p className="lp-eyebrow">From the library</p>
                <h2 className="lp-h2">
                  Companions ready <span className="lp-serif lp-gradient-text">right now.</span>
                </h2>
              </div>
              <Link href="/companions" className="lp-btn lp-btn-ghost">
                View all companions
              </Link>
            </Reveal>
            <div className="lp-cards">
              {featured.map((c, i) => (
                <Reveal key={c.id} delay={i * 100}>
                  <Link href={`/companions/${c.id}`} className="lp-card">
                    <div className="lp-card-top" style={{ backgroundColor: getSubjectColor(c.subject) ?? "#EEF2FF" }}>
                      <span className="lp-card-badge">{c.subject}</span>
                      <Image src={`/icons/${c.subject}.svg`} alt="" width={44} height={44} className="lp-card-icon" />
                    </div>
                    <div className="lp-card-body">
                      <h3 className="lp-card-name">{c.name.trim()}</h3>
                      <p className="lp-card-topic">{c.topic}</p>
                      <div className="lp-card-foot">
                        <span className="lp-card-meta">⏱ {c.duration} min</span>
                        <span className="lp-card-go">Launch lesson →</span>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Plans */}
      <section className="lp-section lp-section-tint" id="plans">
        <div className="lp-container">
          <Reveal className="lp-section-head">
            <p className="lp-eyebrow">Plans</p>
            <h2 className="lp-h2">
              Start small. <span className="lp-serif lp-gradient-text">Grow without limits.</span>
            </h2>
            <p className="lp-lead">Every plan includes live voice lessons. Upgrade only when you need more companions.</p>
          </Reveal>
          <div className="lp-plans">
            {plans.map((plan, i) => (
              <Reveal key={plan.name} delay={i * 110}>
                <article className={plan.featured ? "lp-plan is-featured" : "lp-plan"}>
                  <div className="lp-plan-head">
                    <h3 className="lp-plan-name">{plan.name}</h3>
                    <span className="lp-plan-tag">{plan.tag}</span>
                  </div>
                  <p className="lp-plan-limit">{plan.limit}</p>
                  <ul className="lp-plan-points">
                    {plan.points.map((p) => (
                      <li key={p}>
                        <span className="lp-check" aria-hidden="true">✓</span>
                        {p}
                      </li>
                    ))}
                  </ul>
                  <Link href="/subscription" className={plan.featured ? "lp-btn lp-btn-primary lp-btn-block" : "lp-btn lp-btn-ghost lp-btn-block"}>
                    See pricing
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="lp-section" id="faq">
        <div className="lp-container lp-faq">
          <Reveal className="lp-section-head lp-faq-head">
            <p className="lp-eyebrow">FAQ</p>
            <h2 className="lp-h2">
              Questions, <span className="lp-serif lp-gradient-text">answered.</span>
            </h2>
            <p className="lp-lead">Still curious? Jump in and try a companion. It only takes a minute.</p>
          </Reveal>
          <Reveal delay={100}>
            <Accordion type="single" collapsible className="lp-accordion">
              {faqs.map((f, i) => (
                <AccordionItem key={f.q} value={`faq-${i}`} className="lp-accordion-item">
                  <AccordionTrigger className="lp-accordion-trigger">{f.q}</AccordionTrigger>
                  <AccordionContent className="lp-accordion-content">{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </section>

      {/* Final CTA */}
      <section className="lp-section lp-final-wrap">
        <div className="lp-container">
          <Reveal>
            <div className="lp-final">
              <div className="lp-final-glow" aria-hidden="true" />
              <p className="lp-eyebrow lp-eyebrow-light">Your first lesson is waiting</p>
              <h2 className="lp-h2 lp-h2-light">
                Ready to <span className="lp-serif lp-gold-text">hear yourself learn?</span>
              </h2>
              <p className="lp-lead lp-lead-light">
                Create your first AI companion in under a minute and start talking.
              </p>
              <div className="lp-hero-actions lp-final-actions">
                <Link href="/companions/new" className="lp-btn lp-btn-gold">
                  Create my companion
                </Link>
                <Link href="/companions" className="lp-btn lp-btn-outline-light">
                  Browse the library
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="lp-footer">
        <div className="lp-container lp-footer-inner">
          <div className="lp-footer-brand">
            <Logo />
            <p>Real-time AI voice tutors for curious minds.</p>
          </div>
          <nav className="lp-footer-links" aria-label="Footer">
            <Link href="/companions">Companions</Link>
            <Link href="/companions/new">Build a companion</Link>
            <Link href="/my-journey">My Journey</Link>
            <Link href="/subscription">Plans</Link>
            <Link href="/sign-in">Sign in</Link>
          </nav>
          <p className="lp-footer-copy">© {new Date().getFullYear()} EduVoice. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
};

export default Landing;
