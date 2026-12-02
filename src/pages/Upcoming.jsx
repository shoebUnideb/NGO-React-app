import React from 'react';
import AnimatedSection from '../components/AnimatedSection';
import UpcomingCard from '../components/UpcomingCard';
import upcomingData from '../data/upcoming.json';
import '../styles/main.css';

const Upcoming = () => {
  const { pageTitle, pageSubtitle, emptyMessage, projects } = upcomingData;

  return (
    <div className="upcoming-page">
      <section className="upcoming-hero">
        <div className="container">
          <AnimatedSection>
            <h1 className="section-title">{pageTitle}</h1>
            {pageSubtitle && <p className="subtitle">{pageSubtitle}</p>}
          </AnimatedSection>
        </div>
      </section>

      <section className="upcoming-list">
        <div className="container">
          {projects.length === 0 ? (
            <AnimatedSection delay={0.2}>
              <p className="upcoming-empty">{emptyMessage}</p>
            </AnimatedSection>
          ) : (
            <div className="upcoming-grid">
              {projects.map((project, index) => (
                <AnimatedSection key={project.slug} delay={index * 0.1}>
                  <UpcomingCard project={project} />
                </AnimatedSection>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Upcoming;
