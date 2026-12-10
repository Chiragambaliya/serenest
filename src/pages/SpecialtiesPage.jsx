import React from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '../lib/useSEO';
import { ROUTE_SEO } from '../lib/seo';
import EmergencyNotice from '../components/EmergencyNotice';
import { SPECIALTY_GROUPS, specialtiesInGroup } from '../lib/specialties';
import '../styles/service-detail.css';
import './specialty.css';

export default function SpecialtiesPage() {
  useSEO({ path: '/specialties', ...ROUTE_SEO['/specialties'] });

  return (
    <div className="specialty-page">
      <section className="svd-hero svd-hero--statement">
        <div className="container">
          <p className="svd-eyebrow">Clinical specialties</p>
          <h1>Care for what you are actually going through.</h1>
          <p className="svd-hero__lead">
            Each specialty is a way in. A clinician still decides what the problem is,
            and whether online care is the right setting.
          </p>
          <div className="svd-hero__actions">
            <Link className="btn btn-primary btn-lg" to="/book">Request an appointment</Link>
            <Link className="btn btn-ghost btn-lg" to="/screening">Start a free check</Link>
          </div>
          <p className="specialty-note">
            Serenest focuses on adult care. A person under 18 uses clinical services only
            with a parent or guardian. Child psychiatry is referred when that is the right fit.
          </p>
        </div>
      </section>

      {SPECIALTY_GROUPS.map((group) => {
        const items = specialtiesInGroup(group.id);
        if (!items.length) return null;
        return (
          <section className="svd-section" key={group.id} aria-labelledby={`group-${group.id}`}>
            <div className="container">
              <p className="svd-sidelabel">Specialty</p>
              <h2 id={`group-${group.id}`}>{group.label}</h2>
              <div className="ed-index">
                {items.map((item, i) => (
                  <Link key={item.slug} className="ed-index__row" to={item.href}>
                    <span className="ed-index__num">{String(i + 1).padStart(2, '0')}</span>
                    <span>
                      <h3 className="ed-index__title">{item.name}</h3>
                      <span className="ed-index__meta">{item.symptoms}</span>
                    </span>
                    <p className="ed-index__body">{item.blurb}</p>
                    <span className="ed-index__go" aria-hidden="true">Learn more →</span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <section className="svd-section svd-section--soft">
        <div className="container specialty-narrow">
          <EmergencyNotice />
          <p className="specialty-note">
            Reading a specialty page is not an assessment. You are not charged for sending
            an appointment request. Payment happens after the slot is confirmed.
          </p>
          <div className="svd-hero__actions">
            <Link className="btn btn-primary btn-lg" to="/book">Request an appointment</Link>
            <Link className="btn btn-ghost btn-lg" to="/services">How care works</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
