import { Link } from 'react-router-dom';
import { Code2, Globe, Mail, Heart, Phone } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Link to="/" className="footer__logo">
              VKS
            </Link>
            <p className="footer__tagline">
              Web Developer & Java Enthusiast crafting elegant digital experiences.
            </p>
          </div>

          <div className="footer__links">
            <h4 className="footer__links-title">Quick Links</h4>
            <Link to="/profile">Profile</Link>
            <Link to="/projects">Projects</Link>
            <Link to="/experience">Experience</Link>
          </div>

          <div className="footer__links">
            <h4 className="footer__links-title">Connect</h4>
            <a href={`mailto:${personalInfo.email}`}>
              <Mail size={16} /> Email
            </a>
            <a href={`tel:${personalInfo.phone}`}>
              <Phone size={16} /> {personalInfo.phone}
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer">
              <Globe size={16} /> LinkedIn
            </a>
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer">
              <Code2 size={16} /> GitHub
            </a>
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            © {new Date().getFullYear()} Vishu Kumar Singh. Made with{' '}
            <Heart size={14} className="footer__heart" /> in India.
          </p>
        </div>
      </div>
    </footer>
  );
}
