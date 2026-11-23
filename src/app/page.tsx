import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  Sparkles,
  Heart,
  ArrowDown,
  CalendarDays,
} from "lucide-react";
import { Tooth } from "@/components/ui/tooth";
import { Button } from "@/components/ui/button";
import {
  SectionTitle,
  TreatmentCards,
  FAQ,
  CTA,
  Values,
  Pricing,
} from "@/components/common";
import { photo, articles } from "@/data/content";
import { ReviewCarousel, Reveal } from "@/components/interactions";
import { TeamPreview } from "@/components/home/team-preview";
export const metadata = { alternates: { canonical: "/" } };
export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-grain" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">
              <span />A BETTER DENTAL EXPERIENCE
            </span>
            <h1>
              Your smile deserves
              <br />
              <em>exceptional care.</em>
              <svg viewBox="0 0 390 16" aria-hidden="true">
                <path d="M3 12 Q180 -5 385 8" />
              </svg>
            </h1>
            <p>
              Modern dentistry. Compassionate people. Personalized care.
              <br className="desktop-only" /> Discover a healthier smile, in a
              place that feels right.
            </p>
            <div className="hero-actions">
              <Button>Book your appointment</Button>
              <Link className="plain-link" href="/treatments">
                Explore treatments <ArrowUpRight size={16} />
              </Link>
            </div>
            <div className="hero-assurance">
              <span>
                <Check size={14} />
                Thoughtful, personal care
              </span>
              <span>
                <Check size={14} />
                Comfort at every step
              </span>
            </div>
          </div>
          <div className="hero-visual">
            <Image
              priority
              src="https://images.pexels.com/photos/3845657/pexels-photo-3845657.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Illustrative stock photograph of a dentist talking with a patient"
              fill
              sizes="(max-width: 800px) 100vw, 50vw"
            />
            <div className="photo-caption">A CALMER KIND OF DENTAL CARE</div>
            <div className="floating-card">
              <span className="floating-icon">
                <Tooth size={27} />
              </span>
              <div>
                <strong>Good care starts with you.</strong>
                <small>We listen. We explain. We care.</small>
              </div>
              <span className="floating-star">✧</span>
            </div>
            <div className="visual-tag">
              <span /> Your comfort. Our priority.
            </div>
          </div>
        </div>
        <div className="container hero-bottom">
          <span>SMALL DETAILS. A BIG DIFFERENCE.</span>
          <a href="#care" aria-label="Discover our care">
            <ArrowDown size={18} />
          </a>
          <span>DESIGNED AROUND YOUR SMILE</span>
        </div>
      </section>
      <div className="care-strip">
        <div className="container">
          {[
            [Tooth, "Comprehensive dental care"],
            [Sparkles, "A modern approach"],
            [Heart, "A patient-first philosophy"],
            [CalendarDays, "Appointments around you"],
          ].map(([Icon, label]) => {
            const I = Icon as typeof Tooth;
            return (
              <span key={String(label)}>
                <I size={20} strokeWidth={1.4} />
                {String(label)}
              </span>
            );
          })}
        </div>
      </div>
      <Reveal>
        <section className="section container about-grid" id="care">
          <div className="about-image">
            <Image
              src={photo("photo-1629909613654-28e377c37b09")}
              fill
              sizes="(max-width: 800px) 100vw, 45vw"
              alt="Illustrative light-filled dental treatment room"
            />
            <span className="image-label">
              <span /> A space to feel at ease
            </span>
          </div>
          <div className="about-copy">
            <span className="eyebrow">
              <span />
              WELCOME TO SMILECRAFT
            </span>
            <h2>
              Expert care.
              <br />A human <em>touch.</em>
            </h2>
            <p>
              We believe a visit to the dentist should feel reassuring. A
              conversation, a clear plan, and care that puts you first.
            </p>
            <p>
              From your routine checkup to exploring a new smile, our approach
              brings thoughtful dentistry and personal attention together.
              Because feeling good about your care matters.
            </p>
            <div className="check-list">
              <span>
                <Check />
                Care tailored to your needs
              </span>
              <span>
                <Check />
                Clear, open conversations
              </span>
              <span>
                <Check />A focus on your comfort
              </span>
              <span>
                <Check />
                Support at every step
              </span>
            </div>
            <Button secondary href="/about">
              Get to know us
            </Button>
          </div>
        </section>
      </Reveal>
      <section className="section soft-section">
        <div className="container">
          <SectionTitle
            eyebrow="CARE FOR EVERY SMILE"
            title="Good oral health. Beautiful possibilities."
            text="From everyday essentials to a little more confidence, explore care designed around you."
          />
          <TreatmentCards limit={6} />
          <div className="section-bottom">
            <span>One place for every chapter of your smile.</span>
            <Button secondary href="/treatments">
              Explore all treatments
            </Button>
          </div>
        </div>
      </section>
      <section className="section container">
        <SectionTitle
          eyebrow="THE SMILECRAFT DIFFERENCE"
          title="It’s the little things that matter."
          text="More listening. More clarity. More comfort. A dental experience that puts you at the centre."
        />
        <Values />
      </section>
      <section className="feature-band">
        <div className="container feature-grid">
          <div>
            <span className="eyebrow">A CLEARER PATH TO YOUR SMILE</span>
            <h2>
              A little change.
              <br />
              <em>A lot more you.</em>
            </h2>
            <p>
              Considering clear aligners? Discover a discreet approach to
              straighter teeth, with a plan based on your individual needs.
            </p>
            <ul>
              <li>Removable for eating and daily care</li>
              <li>Planned with your bite and goals in mind</li>
              <li>Professional guidance throughout</li>
            </ul>
            <Button href="/treatments/clear-aligners">
              Discover clear aligners
            </Button>
          </div>
          <div className="feature-image">
            <Image
              src={photo("photo-1609840114035-3c981b782dfe")}
              fill
              sizes="(max-width:800px) 100vw,50vw"
              alt="Illustrative dental consultation and treatment equipment"
            />
            <span>YOUR SMILE. YOUR JOURNEY.</span>
          </div>
        </div>
      </section>
      <section className="section container">
        <SectionTitle
          eyebrow="SIMPLE STEPS. THOUGHTFUL CARE."
          title="A journey that starts with you."
        />
        <div className="journey">
          {[
            "Let’s find a time",
            "Tell us about you",
            "Understand your smile",
            "Make a plan together",
            "Care that continues",
          ].map((x, i) => (
            <div key={x}>
              <span>0{i + 1}</span>
              <h3>{x}</h3>
              <p>
                {
                  [
                    "Share your visit preferences.",
                    "Talk through your concerns.",
                    "An examination guides the next step.",
                    "Explore the options and costs.",
                    "Treatment, aftercare, and follow-up.",
                  ][i]
                }
              </p>
            </div>
          ))}
        </div>
      </section>
      <section className="section soft-section">
        <div className="container review-layout">
          <div>
            <span className="eyebrow">
              <span />
              PATIENT PERSPECTIVES
            </span>
            <h2>
              Good care.
              <br />
              <em>Real conversations.</em>
            </h2>
            <p>Trust is earned, one visit at a time.</p>
          </div>
          <ReviewCarousel />
        </div>
      </section>
      <section className="section container pricing-preview">
        <div>
          <span className="eyebrow">
            <span />
            CLARITY AT EVERY STEP
          </span>
          <h2>
            Let’s talk about
            <br />
            <em>your care.</em>
          </h2>
          <p>Understand your options and costs before making a decision.</p>
          <Button secondary href="/pricing">
            Treatment pricing
          </Button>
        </div>
        <Pricing />
      </section>
      <section className="section container">
        <SectionTitle
          eyebrow="THE SMILE JOURNAL"
          title="A little knowledge. A healthier smile."
          text="Thoughtful reads to help you make sense of your oral health."
        />
        <div className="article-grid">
          {articles.slice(0, 3).map((a) => (
            <Link
              className="article-card"
              href={`/blog/${a.slug}`}
              key={a.slug}
            >
              <div className="article-image">
                <Image
                  src={photo(a.image, 700)}
                  fill
                  sizes="(max-width: 700px) 100vw, 33vw"
                  alt="Illustrative dental care photograph"
                />
              </div>
              <div className="article-meta">
                {a.category}
                <span>4 MIN READ</span>
              </div>
              <h3>{a.title}</h3>
              <span className="text-link">
                Read the story <ArrowUpRight size={16} />
              </span>
            </Link>
          ))}
        </div>
        <div className="center">
          <Button secondary href="/blog">
            Visit the journal
          </Button>
        </div>
      </section>
      <TeamPreview />
      <FAQ />
      <CTA />
    </>
  );
}
