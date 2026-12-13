import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { useSEO } from '../lib/useSEO';
import { ROUTE_SEO } from '../lib/seo';
import { specialtyById, specialtyPath } from '../lib/specialties';

export default function SpecialtyDetailPage() {
  const { specialtyId } = useParams();
  const specialty = specialtyById(specialtyId);
  const path = specialty ? specialtyPath(specialty.id) : '';
  const seo = path ? ROUTE_SEO[path] : null;

  useSEO({
    path: path || '/specialties',
    ...(seo || ROUTE_SEO['/specialties']),
  });

  if (!specialty) return <Navigate to="/specialties" replace />;

  const live = specialty.status === 'live';

  return (
    <div className="specialty-page">
      <section className="specialty-hero">
        <div className="container specialty-hero__inner">
          <p className="kicker">
            <Link to="/specialties">Specialties</Link>
          </p>
          <span className={`specialty-status specialty-status--${specialty.status}`}>
            {live ? 'Appointments open' : 'Coming soon'}
          </span>
          <h1>{specialty.label}</h1>
          <p className="specialty-hero__lead">{specialty.about}</p>
          <div className="specialty-hero__actions">
            {live ? (
              <Link className="btn btn-primary" to={`/book?specialty=${specialty.id}`}>
                Request a {specialty.label.toLowerCase()} appointment
              </Link>
            ) : (
              <Link className="btn btn-primary" to={`/book?specialty=${specialty.id}`}>
                See booking status
              </Link>
            )}
            <Link className="btn btn-ghost" to="/specialties">All specialties</Link>
          </div>
        </div>
      </section>

      <section className="specialty-detail">
        <div className="container specialty-detail__grid">
          <div>
            <h2>What a visit is for</h2>
            <ul>
              {specialty.visitFor.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <aside className="specialty-note">
            <h2>When online care is not enough</h2>
            <p>{specialty.onlineLimit}</p>
            <p className="specialty-note__fine">
              Serenest is not an emergency service. If you or someone else is in immediate danger,
              contact local emergency services.
            </p>
            {!live && (
              <p>
                {specialty.label} consultations are not open for booking yet.
                You can still request psychiatry, psychology, therapy, or counselling.
              </p>
            )}
          </aside>
        </div>
      </section>
    </div>
  );
}
