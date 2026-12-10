import React from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '../lib/useSEO';
import { ROUTE_SEO } from '../lib/seo';
import FaqAccordion from '../components/FaqAccordion';
import EmergencyNotice from '../components/EmergencyNotice';
import ImagePlaceholder from '../components/ImagePlaceholder';
import '../styles/service-detail.css';

const ASSESSED = [
  { title: 'Depression', body: 'Low mood, loss of interest, fatigue, and related symptoms.', href: '/online-psychiatrist-for-depression-india' },
  { title: 'Anxiety disorders', body: 'Generalised anxiety, panic, and social anxiety.', href: '/anxiety-counselling-online-india' },
  { title: 'OCD', body: 'Intrusive thoughts and compulsive behaviours.', href: '/ocd-treatment-online-india' },
  { title: 'Bipolar disorder', body: 'Mood episodes requiring ongoing psychiatric management.', href: '/specialties/bipolar' },
  { title: 'PTSD and trauma', body: 'Intrusive memories, avoidance, and hyperarousal after an overwhelming event.', href: '/specialties/ptsd' },
  { title: 'ADHD (adults)', body: 'Attention, focus, and impulsivity assessment.', href: '/adhd-assessment-online-india' },
  { title: 'Sleep disorders', body: 'Insomnia and disrupted sleep patterns.', href: '/specialties/sleep' },
  { title: 'All specialties', body: 'Mood, anxiety, trauma, sleep, perinatal care, grief, and the rest of the adult list.', href: '/specialties' },
];

const FAQS = [
  { question: 'Is an online psychiatry consultation as effective as an in-person one?', answer: 'For assessment, follow-up, and medication management, telepsychiatry is a recognised model of care under Indian telemedicine guidelines. Some situations — for example, when a physical examination or urgent in-person evaluation is needed — require in-person care instead, and your psychiatrist will tell you if that applies.' },
  { question: 'Can I get a prescription after an online consultation?', answer: 'A registered psychiatrist can issue a prescription when clinically appropriate and permitted under India\'s telemedicine rules. This depends on your specific situation and is decided during the consultation, not guaranteed in advance.' },
  { question: 'What happens in the first session?', answer: 'Your psychiatrist takes a structured history, discusses your symptoms and context, and may use standard screening tools. You\'ll leave with a clear sense of next steps, whether that\'s a treatment plan, further assessment, or a referral.' },
  { question: 'What if I need urgent help?', answer: 'Online psychiatry is not an emergency service. If you or someone else is at immediate risk, contact local emergency services or a crisis helpline directly.' },
];

export default function PsychiatryPage() {
  useSEO({ path: '/services/psychiatry', ...ROUTE_SEO['/services/psychiatry'] });

  return (
    <div className="svd-page">
      {/* Hero — copy left, portrait image right. */}
      <section className="svd-hero">
        <div className="container svd-split">
          <div>
            <p className="svd-eyebrow">Services · Psychiatry</p>
            <h1>What psychiatric care on Serenest involves</h1>
            <p className="svd-hero__lead">
              Assessment, diagnosis, and medication planning from a licensed psychiatrist —
              delivered over secure video, audio, or chat, with a clear plan for follow-up.
            </p>
            <div className="svd-hero__actions">
              <Link className="btn btn-primary btn-lg" to="/book">Book an Appointment</Link>
              <Link className="btn btn-ghost btn-lg" to="/screening">Start with screening</Link>
            </div>
          </div>
          <div className="svd-split__media">
            <ImagePlaceholder
              asset="psychiatry-consultation-desk.jpg"
              direction="A psychiatrist's desk mid-consultation — notes, a laptop turned away from camera, daylight. No identifiable patient."
              src="/images/editorial/psychiatry-consultation-desk-v1.jpg"
              alt="A psychiatrist's desk prepared for a consultation with two guest chairs"
              loading="eager"
            />
          </div>
        </div>
      </section>

      {/* Conditions — a wide two-column reference list, no boxes. */}
      <section className="svd-section">
        <div className="container">
          <p className="svd-sidelabel">Scope</p>
          <h2>Conditions commonly assessed</h2>
          <p className="svd-section-lead">
            This is not a diagnostic tool — it's a guide to when psychiatric assessment is often
            appropriate. Your psychiatrist will make the actual clinical assessment.
          </p>
          <div className="ed-index">
            {ASSESSED.map((item, i) => (
              <Link key={item.title} className="ed-index__row" to={item.href}>
                <span className="ed-index__num">{String(i + 1).padStart(2, '0')}</span>
                <span>
                  <h3 className="ed-index__title">{item.title}</h3>
                </span>
                <p className="ed-index__body">{item.body}</p>
                <span className="ed-index__go" aria-hidden="true">Learn more →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* First consultation — margin label beside the body copy. */}
      <section className="svd-section svd-section--soft">
        <div className="container svd-split svd-split--aside">
          <div>
            <p className="svd-sidelabel">Your first session</p>
          </div>
          <div>
            <h2>What happens in the first consultation</h2>
            <p className="svd-section-lead">
              A structured intake, a discussion of your history and current symptoms, and — where
              useful — standard screening tools like the PHQ-9 or GAD-7. You leave with a clear
              next step, not just a conversation.
            </p>
            <p className="svd-statement">
              Some conditions respond well to medication, others to therapy, and many benefit
              from both.
            </p>
            <p className="svd-section-lead" style={{ marginTop: '1.5rem' }}>
              Your psychiatrist will discuss the options relevant to your situation — Serenest
              does not promise a specific treatment outcome in advance.
            </p>
          </div>
        </div>
      </section>

      {/* Follow-up + boundaries — image left, copy right. */}
      <section className="svd-section">
        <div className="container svd-split svd-split--reverse">
          <div>
            <p className="svd-sidelabel">Continuity</p>
            <h2>Follow-up care</h2>
            <p className="svd-section-lead">
              Psychiatric care is rarely a single session. Follow-ups let your psychiatrist track
              how a treatment plan is working and adjust it — session notes and history stay
              connected on Serenest so you don't have to repeat your story each time.
            </p>
            <h3 style={{ marginTop: '2rem', marginBottom: '0.6rem' }}>Online consultation boundaries</h3>
            <p className="svd-section-lead" style={{ margin: '0 0 1.5rem' }}>
              Telepsychiatry works well for assessment, therapy, and medication follow-up. It is not
              a substitute for emergency or in-person care when that's what's clinically needed —
              your psychiatrist will tell you if your situation requires it.
            </p>
            <EmergencyNotice />
          </div>
          <div className="svd-split__media">
            <ImagePlaceholder
              asset="psychiatry-followup-notes.jpg"
              direction="Handwritten clinical notes and a prescription pad on a warm wooden surface, shallow depth of field."
              src="/images/editorial/psychiatry-followup-notes-v1.jpg"
              alt="Clinical follow-up notes, a blank prescription pad, pen, and reading glasses"
            />
          </div>
        </div>
      </section>

      <section className="svd-section svd-section--soft">
        <div className="container">
          <p className="svd-sidelabel">Questions</p>
          <h2>Frequently asked questions</h2>
          <FaqAccordion items={FAQS} />
        </div>
      </section>

      <section className="svd-cta">
        <div className="container">
          <h2>Ready to speak with a psychiatrist?</h2>
          <p>Book a time that works for you — we confirm by phone or WhatsApp.</p>
          <div className="svd-cta__actions">
            <Link className="btn btn-primary btn-lg" to="/book">Book an Appointment</Link>
            <Link className="btn btn-ghost btn-lg" to="/services">Compare services</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
