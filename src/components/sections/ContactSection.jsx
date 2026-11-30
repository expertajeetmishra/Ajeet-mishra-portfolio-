import { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Globe,
  Copy,
  Check,
  Send,
  ExternalLink,
} from 'lucide-react';
import { personalInfo } from '../../data/resumeData';

export default function ContactSection({ onNotify }) {
  const [copiedField, setCopiedField] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    topic: 'Training / Workshop Inquiry',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleCopy = async (label, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      onNotify?.(`${label} copied to clipboard!`);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      onNotify?.(`${label}: ${value}`);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      onNotify?.('Please fill in your name, email, and message.');
      return;
    }
    setSubmitted(true);
    onNotify?.('Message prepared! You can also launch your email client below.');
  };

  const mailtoHref = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
    `[Portfolio] ${formData.topic} from ${formData.name || 'Visitor'}`
  )}&body=${encodeURIComponent(
    `${formData.message}\n\n---\nFrom: ${formData.name} (${formData.email})`
  )}`;

  return (
    <section id="contact" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">08 / Contact</span>
          <h2 className="section-title">Let&apos;s Collaborate &amp; Connect</h2>
          <p className="section-subtitle">
            Reach out for Java Full Stack training programs, college bootcamps, DSA workshops, or
            technical mentoring.
          </p>
        </div>

        <div className="contact-layout">
          <div className="contact-cards-column">
            <div className="contact-info-card card">
              <div className="contact-icon">
                <Mail size={19} />
              </div>
              <div className="contact-info-body">
                <span className="contact-label">Email</span>
                <a href={`mailto:${personalInfo.email}`} className="contact-value">
                  {personalInfo.email}
                </a>
              </div>
              <button
                type="button"
                className="btn-icon"
                onClick={() => handleCopy('Email', personalInfo.email)}
                aria-label="Copy email address"
              >
                {copiedField === 'Email' ? <Check size={16} /> : <Copy size={16} />}
              </button>
            </div>

            <div className="contact-info-card card">
              <div className="contact-icon">
                <Phone size={19} />
              </div>
              <div className="contact-info-body">
                <span className="contact-label">Phone</span>
                <a href={`tel:${personalInfo.phone}`} className="contact-value">
                  +91 {personalInfo.phone}
                </a>
              </div>
              <button
                type="button"
                className="btn-icon"
                onClick={() => handleCopy('Phone', personalInfo.phone)}
                aria-label="Copy phone number"
              >
                {copiedField === 'Phone' ? <Check size={16} /> : <Copy size={16} />}
              </button>
            </div>

            <div className="contact-info-card card">
              <div className="contact-icon">
                <Globe size={19} />
              </div>
              <div className="contact-info-body">
                <span className="contact-label">LinkedIn</span>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-value"
                >
                  linkedin.com/in/trainer-ajeet-mishra
                </a>
              </div>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="btn-icon"
                aria-label="Open LinkedIn profile"
              >
                <ExternalLink size={16} />
              </a>
            </div>

            <div className="contact-info-card card">
              <div className="contact-icon">
                <MapPin size={19} />
              </div>
              <div className="contact-info-body">
                <span className="contact-label">Location</span>
                <span className="contact-value">{personalInfo.address}</span>
              </div>
            </div>
          </div>

          <form className="contact-form card" onSubmit={handleSubmit} noValidate>
            <h3 className="form-title">Send a Direct Message</h3>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="contact-name">Your Name</label>
                <input
                  id="contact-name"
                  type="text"
                  placeholder="e.g. Rahul Sharma"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-email">Your Email</label>
                <input
                  id="contact-email"
                  type="email"
                  placeholder="you@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="contact-topic">Inquiry Topic</label>
              <select
                id="contact-topic"
                value={formData.topic}
                onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
              >
                <option>Training / Workshop Inquiry</option>
                <option>Java Full Stack / DSA Bootcamp</option>
                <option>Corporate / Freelance Engagement</option>
                <option>Student Mentorship / Project Guidance</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                rows={4}
                placeholder="Tell me about your batch, training goals, or timeline..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                required
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                <Send size={16} />
                <span>Prepare Message</span>
              </button>

              {submitted && (
                <a href={mailtoHref} className="btn btn-secondary">
                  <Mail size={16} />
                  <span>Open in Email App</span>
                </a>
              )}
            </div>

            {submitted && (
              <div className="form-confirmation" role="status">
                Thanks, <strong>{formData.name}</strong>! Your message for{' '}
                <em>{formData.topic}</em> is ready. Click &ldquo;Open in Email App&rdquo; or email{' '}
                <strong>{personalInfo.email}</strong> directly.
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
