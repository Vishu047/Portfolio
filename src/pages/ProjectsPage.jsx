import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Code2, Filter } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';
import { projects } from '../data/portfolioData';
import './ProjectsPage.css';

export default function ProjectsPage() {
  const allTechs = ['All', ...new Set(projects.flatMap((p) => p.tech))];
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.tech.includes(activeFilter));

  return (
    <div className="page-wrapper projects-page">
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
            Projects
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            My <span className="gradient-text">Projects</span>
          </motion.h1>
          <motion.p
            className="page-hero__subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            A curated collection of projects I've designed, developed, and shipped.
          </motion.p>
        </div>
      </section>

      {/* ===== FILTER + GRID ===== */}
      <section className="section">
        <div className="container">
          <AnimatedSection>
            <div className="projects-filter">
              <Filter size={18} className="projects-filter__icon" />
              {allTechs.map((tech) => (
                <button
                  key={tech}
                  className={`projects-filter__btn ${
                    activeFilter === tech ? 'projects-filter__btn--active' : ''
                  }`}
                  onClick={() => setActiveFilter(tech)}
                >
                  {tech}
                </button>
              ))}
            </div>
          </AnimatedSection>

          <motion.div className="projects-grid" layout>
            <AnimatePresence mode="popLayout">
              {filtered.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.35 }}
                  className="projects-grid__item"
                >
                  <div className="pcard glass-card">
                    <div
                      className="pcard__banner"
                      style={{ background: project.gradient }}
                    >
                      <span className="pcard__number">0{project.id}</span>
                      {project.featured && (
                        <span className="pcard__featured">★ Featured</span>
                      )}
                    </div>

                    <div className="pcard__body">
                      <h3>{project.title}</h3>
                      <p>{project.description}</p>

                      <div className="pcard__tags">
                        {project.tech.map((t) => (
                          <span key={t} className="badge">
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="pcard__actions">
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary pcard__btn"
                        >
                          <Code2 size={16} /> View Code
                        </a>
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-outline pcard__btn"
                        >
                          <ExternalLink size={14} /> Live Demo
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
