import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ExternalLink, Code2, Globe, Mail, Phone, ChevronDown } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';
import ParticleBackground from '../components/ParticleBackground';
import { personalInfo, projects, skills, stats } from '../data/portfolioData';
import './HomePage.css';

export default function HomePage() {
  return (
    <div className="page-wrapper home-page">
      {/* ===== HERO ===== */}
      <section className="hero">
        <ParticleBackground />
        <div className="hero__glow hero__glow--1" />
        <div className="hero__glow hero__glow--2" />

        <div className="container hero__content">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.25, 0.4, 0.25, 1] }}
          >
            <span className="hero__greeting">Hello, I'm</span>
          </motion.div>

          <motion.h1
            className="hero__name"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            {personalInfo.displayName}{' '}
            <span className="gradient-text">Kumar Singh</span>
          </motion.h1>

          <motion.p
            className="hero__title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            {personalInfo.title}
          </motion.p>

          <motion.p
            className="hero__subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
          >
            {personalInfo.subtitle}
          </motion.p>

          <motion.div
            className="hero__actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
          >
            <Link to="/projects" className="btn-primary">
              View My Work <ArrowRight size={18} />
            </Link>
            <Link to="/profile" className="btn-outline">
              About Me
            </Link>
          </motion.div>

          <motion.div
            className="hero__socials"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.8 }}
          >
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <Code2 size={20} />
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <Globe size={20} />
            </a>
            <a href={`mailto:${personalInfo.email}`} aria-label="Email">
              <Mail size={20} />
            </a>
            <a href={`tel:${personalInfo.phone}`} aria-label="Phone">
              <Phone size={20} />
            </a>
          </motion.div>
        </div>

        <motion.div
          className="hero__scroll-indicator"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.5 }}
        >
          <ChevronDown size={24} />
        </motion.div>
      </section>

      {/* ===== STATS BAR ===== */}
      <AnimatedSection className="stats-bar">
        <div className="container stats-bar__grid">
          {stats.map((stat, i) => (
            <div key={i} className="stats-bar__item">
              <span className="stats-bar__value gradient-text">
                {stat.value}{stat.suffix}
              </span>
              <span className="stats-bar__label">{stat.label}</span>
            </div>
          ))}
        </div>
      </AnimatedSection>

      {/* ===== QUICK ABOUT ===== */}
      <section className="section quick-about">
        <div className="container">
          <AnimatedSection>
            <span className="section-label">About</span>
            <h2 className="section-title">
              A passionate developer on a{' '}
              <span className="gradient-text">journey</span>
            </h2>
            <p className="section-subtitle">{personalInfo.bio}</p>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="quick-about__skills">
              {skills.slice(0, 6).map((skill) => (
                <div key={skill.name} className="quick-about__skill glass-card">
                  <span className="quick-about__skill-icon">{skill.icon}</span>
                  <span className="quick-about__skill-name">{skill.name}</span>
                </div>
              ))}
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.3}>
            <Link to="/profile" className="btn-outline" style={{ marginTop: 32 }}>
              Full Profile <ArrowRight size={16} />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* ===== FEATURED PROJECTS ===== */}
      <section className="section featured-projects">
        <div className="container">
          <AnimatedSection>
            <span className="section-label">Projects</span>
            <h2 className="section-title">
              Featured <span className="gradient-text">Work</span>
            </h2>
            <p className="section-subtitle">
              Some of the projects I've built — from open-source tools to full-stack apps.
            </p>
          </AnimatedSection>

          <div className="featured-projects__grid">
            {projects.filter(p => p.featured).map((project, i) => (
              <AnimatedSection key={project.id} delay={i * 0.15}>
                <div className="project-card glass-card">
                  <div className="project-card__header" style={{ background: project.gradient }}>
                    <span className="project-card__number">0{project.id}</span>
                  </div>
                  <div className="project-card__body">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div className="project-card__tags">
                      {project.tech.map((t) => (
                        <span key={t} className="badge">{t}</span>
                      ))}
                    </div>
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-card__link"
                    >
                      View Project <ExternalLink size={14} />
                    </a>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection delay={0.3}>
            <div style={{ textAlign: 'center', marginTop: 48 }}>
              <Link to="/projects" className="btn-primary">
                All Projects <ArrowRight size={18} />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="section cta-section">
        <div className="container">
          <AnimatedSection className="cta-section__inner glass-card">
            <h2>
              Let's build something{' '}
              <span className="gradient-text">amazing</span> together
            </h2>
            <p>
              I'm always open to new opportunities, collaborations, and exciting projects.
            </p>
            <div className="cta-section__actions">
              <a href={`mailto:${personalInfo.email}`} className="btn-primary">
                Get in Touch <Mail size={18} />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                LinkedIn <Globe size={16} />
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
