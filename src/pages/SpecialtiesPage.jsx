import React from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '../lib/useSEO';
import { ROUTE_SEO } from '../lib/seo';
import {
  SPECIALTY_GROUPS,
  specialtiesInGroup,
  specialtyPath,
} from '../lib/specialties';

export default function SpecialtiesPage() {
  useSEO({ path: '/specialties', ...ROUTE_SEO['/specialties'] });

  return (
    <div className="specialty-page">
      <section className="specialty-hero">
        <div className="container specialty-hero__inner">
          <p className="kicker">Specialties</p>
          <h1>Care organised by the kind of clinician you need.</h1>
          <p className="specialty-hero__lead">
            Psychiatry, psychology, therapy, and counselling are open for appointment requests.
            Other medical specialties are listed so you can see what each visit is for.
            Those clinics are not taking bookings yet.
          </p>
          <div className="specialty-hero__actions">
            <Link className="btn btn-primary" to="/book">Request a mental health appointment</Link>
            <Link className="btn btn-ghost" to="/patient/find-professional">Find a clinician</Link>
          </div>
        </div>
      </section>

      {SPECIALTY_GROUPS.map((group) => (
        <section key={group.id} className="specialty-group" aria-labelledby={`group-${group.id}`}>
          <div className="container">
            <header className="specialty-group__head">
              <h2 id={`group-${group.id}`}>{group.label}</h2>
              <p>{group.summary}</p>
            </header>
            <div className="specialty-grid">
              {specialtiesInGroup(group.id).map((item) => (
                <Link key={item.id} className="specialty-card" to={specialtyPath(item.id)}>
                  <span className={`specialty-status specialty-status--${item.status}`}>
                    {item.status === 'live' ? 'Appointments open' : 'Coming soon'}
                  </span>
                  <h3>{item.label}</h3>
                  <p>{item.short}</p>
                  <span className="specialty-card__go">View specialty</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
