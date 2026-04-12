import { motion } from 'framer-motion';
import { MapPin, Calendar, BookOpen, Code2, Briefcase, Award } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';
import { personalInfo, skills } from '../data/portfolioData';
import './ProfilePage.css';

export default function ProfilePage() {
  const categories = [...new Set(skills.map((s) => s.category))];

  return (
    <div className="page-wrapper profile-page">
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
            Profile
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            About <span className="gradient-text">Me</span>
          </motion.h1>
          <motion.p
            className="page-hero__subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Get to know who I am, what I do, and the technologies I work with.
          </motion.p>
        </div>
      </section>

      {/* ===== PROFILE CARD ===== */}
      <section className="section">
        <div className="container">
          <AnimatedSection>
            <div className="profile-card glass-card">
              <div className="profile-card__avatar">
                <div className="profile-card__avatar-ring">
                  <span className="profile-card__initials">VS</span>
                </div>
              </div>
              <div className="profile-card__info">
                <h2>{personalInfo.name}</h2>
                <p className="profile-card__title">{personalInfo.title}</p>
                <div className="profile-card__meta">
                  <span><MapPin size={16} /> VIT Bhopal, India</span>
                  <span><Calendar size={16} /> Graduating {personalInfo.graduationYear}</span>
                  <span><BookOpen size={16} /> {personalInfo.degree}</span>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ===== BIO ===== */}
      <section className="section">
        <div className="container">
          <AnimatedSection>
            <div className="bio-section glass-card">
              <div className="bio-section__icon">
                <Briefcase size={28} />
              </div>
              <div>
                <h3>My Story</h3>
                <p>{personalInfo.bio}</p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ===== SKILLS ===== */}
      <section className="section">
        <div className="container">
          <AnimatedSection>
            <span className="section-label">Skills</span>
            <h2 className="section-title">
              Technical <span className="gradient-text">Arsenal</span>
            </h2>
            <p className="section-subtitle">
              Technologies and tools I use to bring ideas to life.
            </p>
          </AnimatedSection>

          {categories.map((cat, ci) => (
            <AnimatedSection key={cat} delay={ci * 0.1}>
              <div className="skills-category">
                <h4 className="skills-category__title">
                  <Code2 size={18} /> {cat}
                </h4>
                <div className="skills-category__grid">
                  {skills
                    .filter((s) => s.category === cat)
                    .map((skill) => (
                      <div key={skill.name} className="skill-card glass-card">
                        <span className="skill-card__icon">{skill.icon}</span>
                        <div className="skill-card__info">
                          <span className="skill-card__name">{skill.name}</span>
                          <div className="skill-card__bar">
                            <motion.div
                              className="skill-card__bar-fill"
                              initial={{ width: 0 }}
                              whileInView={{ width: `${skill.level}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 1, delay: 0.2 }}
                            />
                          </div>
                        </div>
                        <span className="skill-card__level">{skill.level}%</span>
                      </div>
                    ))}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* ===== EDUCATION ===== */}
      <section className="section">
        <div className="container">
          <AnimatedSection>
            <span className="section-label">Education</span>
            <h2 className="section-title">
              Academic <span className="gradient-text">Background</span>
            </h2>
          </AnimatedSection>

          <AnimatedSection delay={0.15}>
            <div className="education-card glass-card">
              <div className="education-card__icon">
                <Award size={28} />
              </div>
              <div>
                <h3>{personalInfo.degree}</h3>
                <p className="education-card__school">{personalInfo.university}</p>
                <p className="education-card__year">2023 — {personalInfo.graduationYear}</p>
                <p>
                  Pursuing a strong foundation in computer science, with focus on
                  programming, algorithms, data structures, and modern web technologies.
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
