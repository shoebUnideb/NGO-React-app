import React, { useState } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { FaCalendarAlt, FaMapMarkerAlt, FaBuilding, FaArrowLeft } from 'react-icons/fa';
import AnimatedSection from '../components/AnimatedSection';
import upcomingData from '../data/upcoming.json';
import { formatDate, formatDateRange } from '../utils/formatDate';
import '../styles/main.css';

const Paragraphs = ({ text }) => (
  (text || '').split(/\n\s*\n/).filter((p) => p.trim()).map((para, i) => <p key={i}>{para}</p>)
);

const ApplyButton = ({ text, link }) => {
  if (!text || !link) return null;
  const internal = link.startsWith('/');
  return internal ? (
    <Link to={link} className="btn btn-primary upcoming-apply-btn">{text}</Link>
  ) : (
    <a href={link} target="_blank" rel="noreferrer" className="btn btn-primary upcoming-apply-btn">{text}</a>
  );
};

const UpcomingProject = () => {
  const { slug } = useParams();
  const [lightbox, setLightbox] = useState(null);
  const project = upcomingData.projects.find((p) => p.slug === slug);

  if (!project) {
    return <Navigate to="/upcoming" replace />;
  }

  const dates = formatDateRange(project.startDate, project.endDate);
  const images = (project.images || []).filter(Boolean);
  const updates = (project.updates || []).filter((u) => u.title || u.text);

  return (
    <div className="upcoming-detail-page">
      {lightbox !== null && (
        <div className="lightbox-overlay" onClick={() => setLightbox(null)}>
          <button className="lightbox-close" onClick={() => setLightbox(null)}>&#x2715;</button>
          <img
            src={lightbox}
            alt="Enlarged"
            className="lightbox-img"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      {project.coverImage && (
        <section className="visegrad-hero">
          <img src={project.coverImage} alt={project.title} className="visegrad-hero-single-img" />
        </section>
      )}

      <section className="upcoming-detail">
        <div className="container">
          <Link to="/upcoming" className="upcoming-back"><FaArrowLeft /> All upcoming projects</Link>
          <div className="upcoming-detail-layout">
            <AnimatedSection delay={0.1}>
              <div className="upcoming-detail-main">
                <span className="projects-featured-badge">Upcoming</span>
                <h1 className="upcoming-detail-title">{project.title}</h1>
                <div className="upcoming-description">
                  <Paragraphs text={project.description} />
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <aside className="upcoming-info-card">
                <h3>Event Details</h3>
                <div className="upcoming-info-row">
                  <FaCalendarAlt />
                  <div>
                    <span className="upcoming-info-label">Dates</span>
                    <p>{dates || 'To be announced'}</p>
                  </div>
                </div>
                {project.location && (
                  <div className="upcoming-info-row">
                    <FaMapMarkerAlt />
                    <div>
                      <span className="upcoming-info-label">Location</span>
                      <p>{project.location}</p>
                    </div>
                  </div>
                )}
                {project.venue && (
                  <div className="upcoming-info-row">
                    <FaBuilding />
                    <div>
                      <span className="upcoming-info-label">Venue</span>
                      <p>{project.venue}</p>
                    </div>
                  </div>
                )}
                <ApplyButton text={project.applyText} link={project.applyLink} />
              </aside>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {updates.length > 0 && (
        <section className="upcoming-updates">
          <div className="container">
            <AnimatedSection delay={0.2}>
              <h2 className="visegrad-gallery-title">Latest Updates</h2>
            </AnimatedSection>
            <ol className="upcoming-timeline">
              {updates.map((update, i) => (
                <li key={i} className="upcoming-timeline-item">
                  <AnimatedSection delay={0.1 * i}>
                    {update.date && <span className="upcoming-timeline-date">{formatDate(update.date)}</span>}
                    {update.title && <h3>{update.title}</h3>}
                    <Paragraphs text={update.text} />
                  </AnimatedSection>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {images.length > 0 && (
        <section className="visegrad-gallery-section">
          <AnimatedSection delay={0.2}>
            <h2 className="visegrad-gallery-title">Photos</h2>
          </AnimatedSection>
          <div className="visegrad-gallery-grid">
            {images.map((src, i) => (
              <div className="visegrad-gallery-item" key={i} onClick={() => setLightbox(src)}>
                <img src={src} alt={`${project.title} ${i + 1}`} />
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default UpcomingProject;
