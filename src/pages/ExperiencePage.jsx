import { motion } from 'framer-motion';
import { Trophy, GraduationCap, Calendar, ExternalLink, MapPin } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';
import { experiences } from '../data/portfolioData';
import './ExperiencePage.css';

const typeIcons = {
  hackathon: <Trophy size={24} />,
  education: <GraduationCap size={24} />,
  work: <Trophy size={24} />,
};

const typeColors = {
  hackathon: '#F59E0B',
  education: '#3B82F6',
  work: '#10B981',
};

export default function ExperiencePage() {
  return (
    <div className="page-wrapper experience-page">
      {/* ===== PAGE HERO ===== */}
      <section className="page-hero">
        <div className="page-hero__glow" />
        <div className="container page-hero__content">
          <motion.span
            className="section-label"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Experience
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Experience & <span className="gradient-text">Journey</span>
          </motion.h1>
          <motion.p
            className="page-hero__subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            My journey through hackathons, education, and real-world development.
          </motion.p>
        </div>
      </section>

      {/* ===== TIMELINE ===== */}
      <section className="section">
        <div className="container">
          <AnimatedSection>
            <span className="section-label">Timeline</span>
            <h2 className="section-title">
              My <span className="gradient-text">Journey</span>
            </h2>
          </AnimatedSection>

          <div className="timeline">
            <div className="timeline__line" />

            {experiences.map((exp, i) => (
              <AnimatedSection
                key={exp.id}
                delay={i * 0.15}
                className={`timeline__item ${
                  i % 2 === 0 ? 'timeline__item--left' : 'timeline__item--right'
                }`}
              >
                <div
                  className="timeline__dot"
                  style={{ background: typeColors[exp.type] }}
                />

                <div className="timeline__card glass-card">
                  <div className="timeline__card-header">
                    <div
                      className="timeline__type-icon"
                      style={{
                        background: `${typeColors[exp.type]}18`,
                        color: typeColors[exp.type],
                      }}
                    >
                      {typeIcons[exp.type]}
                    </div>
                    <div>
                      <h3>{exp.title}</h3>
                      <p className="timeline__org">{exp.organization}</p>
                    </div>
                  </div>

                  <div className="timeline__card-meta">
                    <span>
                      <Calendar size={14} /> {exp.date}
                    </span>
                  </div>

                  {exp.image && (
                    <div className="timeline__card-image">
                      <img src={exp.image} alt={exp.title} />
                    </div>
                  )}

                  <p className="timeline__card-desc">{exp.description}</p>

                  {exp.link && (
                    <a
                      href={exp.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="timeline__card-link"
                    >
                      Learn More <ExternalLink size={14} />
                    </a>
                  )}
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ===== HIGHLIGHTS ===== */}
      <section className="section">
        <div className="container">
          <AnimatedSection>
            <span className="section-label">Highlights</span>
            <h2 className="section-title">
              Key <span className="gradient-text">Achievements</span>
            </h2>
          </AnimatedSection>

          <div className="highlights-grid">
            <AnimatedSection delay={0.1}>
              <div className="highlight-card glass-card">
                <div className="highlight-card__icon" style={{ background: 'rgba(245, 158, 11, 0.12)', color: '#F59E0B' }}>
                  <Trophy size={28} />
                </div>
                <h3>FOSS Hack 2025</h3>
                <p>Participated in a 48-hour open-source hackathon, collaborating on innovative FOSS solutions with developers across India.</p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="highlight-card glass-card">
                <div className="highlight-card__icon" style={{ background: 'rgba(59, 130, 246, 0.12)', color: '#3B82F6' }}>
                  <GraduationCap size={28} />
                </div>
                <h3>VIT Bhopal</h3>
                <p>Pursuing B.Tech in Computer Science with a strong focus on practical applications of DSA, web development, and software engineering.</p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.3}>
              <div className="highlight-card glass-card">
                <div className="highlight-card__icon" style={{ background: 'rgba(16, 185, 129, 0.12)', color: '#10B981' }}>
                  <MapPin size={28} />
                </div>
                <h3>Open Source</h3>
                <p>Active contributor to open-source projects, sharing code and learning from the global developer community on GitHub.</p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </div>
  );
}
