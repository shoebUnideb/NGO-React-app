import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa';
import { dateBadge, formatDateRange } from '../utils/formatDate';
import '../styles/main.css';

const UpcomingCard = ({ project }) => {
  const link = `/upcoming/${project.slug}`;
  const badge = dateBadge(project.startDate);
  const dates = formatDateRange(project.startDate, project.endDate);

  return (
    <motion.div
      className="project-card upcoming-card"
      whileHover={{ y: -10 }}
      transition={{ duration: 0.3 }}
    >
      <Link to={link} className="project-image upcoming-card-image">
        {project.coverImage ? (
          <img src={project.coverImage} alt={project.title} />
        ) : (
          <div className="upcoming-card-image-empty"><FaCalendarAlt /></div>
        )}
        {badge && (
          <span className="upcoming-date-badge">
            <span className="upcoming-date-badge-day">{badge.day}</span>
            <span className="upcoming-date-badge-month">{badge.month}</span>
          </span>
        )}
      </Link>
      <div className="project-content upcoming-card-content">
        <h3>{project.title}</h3>
        <ul className="upcoming-meta">
          <li><FaCalendarAlt /> <span>{dates || 'Dates to be announced'}</span></li>
          {project.location && <li><FaMapMarkerAlt /> <span>{project.location}</span></li>}
        </ul>
        <Link to={link} className="btn btn-primary upcoming-card-button">View Details</Link>
      </div>
    </motion.div>
  );
};

export default UpcomingCard;
