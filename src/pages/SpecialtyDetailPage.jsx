import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { useSEO } from '../lib/useSEO';
import { ROUTE_SEO } from '../lib/seo';
import EmergencyNotice from '../components/EmergencyNotice';
import FaqAccordion from '../components/FaqAccordion';
import NotFoundPage from './NotFoundPage';
import {
  SHARED_REFERENCES,
  relatedSpecialties,
  specialtyBySlug,
} from '../lib/specialties';
import '../styles/service-detail.css';
import './specialty.css';

export default function SpecialtyDetailPage() {
  const { slug } = useParams();
  const specialty = specialtyBySlug(slug);
  const path = specialty ? specialty.href : '/404';
  const seo = specialty
    ? (ROUTE_SEO[path] || ROUTE_SEO['/specialties'])
    : {
        title: 'Page not found | Serenest',
        description: 'The page you are looking for could not be found.',
        noindex: true,
      };
  useSEO({ path, ...seo });

  if (!specialty) return <NotFoundPage />;
  if (!specialty.page) return <Navigate to={specialty.href} replace />;

  const related = relatedSpecialties(specialty.slug);
  const references = [...(specialty.references || []), ...SHARED_REFERENCES];

  return (
    <div className="specialty-page">
      <section className="svd-hero svd-hero--statement">
        <div className="container">
          <p className="svd-eyebrow">{specialty.kicker}</p>
          <h1>{specialty.headline}</h1>
          <p className="svd-hero__lead">{specialty.lead}</p>
          <div className="svd-hero__actions">
            <Link className="btn btn-primary btn-lg" to="/book">Request an appointment</Link>
            {specialty.secondary ? (
              <Link className="btn btn-ghost btn-lg" to={specialty.secondary.href}>
                {specialty.secondary.label}
              </Link>
            ) : null}
          </div>
          <p className="specialty-note">
            Sessions in English, Hindi, and Gujarati where the treating clinician supports
            the language. Available across India. This page is general information, not a diagnosis.
          </p>
        </div>
      </section>

      <section className="svd-section">
        <div className="container">
          <p className="svd-sidelabel">What people describe</p>
          <h2>{specialty.name}</h2>
          <p className="svd-section-lead">{specialty.looksLike}</p>
          <div className="ed-index">
            {specialty.pillars.map((item, i) => (
              <article key={item.title} className="ed-index__row">
                <span className="ed-index__num">{String(i + 1).padStart(2, '0')}</span>
                <span>
                  <h3 className="ed-index__title">{item.title}</h3>
                </span>
                <p className="ed-index__body">{item.body}</p>
                <span />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="svd-section svd-section--soft">
        <div className="container">
          <p className="svd-sidelabel">Limits</p>
          <h2>What online care can and cannot do</h2>
          <div className="specialty-limits">
            <EmergencyNotice />
            {specialty.limits.map((item) => (
              <article key={item.title} className="specialty-limit">
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
            <article className="specialty-limit">
              <h3>Adult care</h3>
              <p>
                Serenest focuses on adults. A person under 18 uses clinical services only
                with a parent or guardian, and child psychiatry is referred when that is the right fit.
              </p>
            </article>
            <article className="specialty-limit">
              <h3>No promised outcome</h3>
              <p>
                A booking is a request for an assessment. It is not a guarantee of a diagnosis,
                a prescription, a certificate, or a particular result.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="svd-section">
        <div className="container specialty-narrow">
          <p className="svd-sidelabel">Questions</p>
          <h2>Common questions</h2>
          <FaqAccordion
            items={specialty.faqs.map(({ q, a }) => ({ question: q, answer: a }))}
          />
        </div>
      </section>

      {related.length > 0 && (
        <section className="svd-section svd-section--soft">
          <div className="container">
            <p className="svd-sidelabel">Related</p>
            <h2>Other places to start</h2>
            <div className="ed-index">
              {related.map((item, i) => (
                <Link key={item.slug} className="ed-index__row" to={item.href}>
                  <span className="ed-index__num">{String(i + 1).padStart(2, '0')}</span>
                  <span>
                    <h3 className="ed-index__title">{item.name}</h3>
                  </span>
                  <p className="ed-index__body">{item.blurb}</p>
                  <span className="ed-index__go" aria-hidden="true">Learn more →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="svd-section">
        <div className="container specialty-narrow">
          <p className="svd-sidelabel">Sources</p>
          <h2>Further reading</h2>
          <ul className="specialty-sources">
            {references.map((item) => (
              <li key={item.href}>
                <a href={item.href} target="_blank" rel="noopener noreferrer">{item.label}</a>
                {item.note ? <span> — {item.note}</span> : null}
              </li>
            ))}
          </ul>
          <p className="specialty-note">
            This page is general information. It is not medical advice, a diagnosis, or a treatment plan.
          </p>
        </div>
      </section>

      <section className="svd-cta">
        <div className="container">
          <h2>Request a slot when you are ready</h2>
          <p>You do not pay until the appointment is confirmed. If you are in immediate danger, do not use this form.</p>
          <div className="svd-cta__actions">
            <Link className="btn btn-primary btn-lg" to="/book">Request an appointment</Link>
            <Link className="btn btn-ghost btn-lg" to="/specialties">All specialties</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
