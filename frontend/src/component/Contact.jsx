import { useEffect, useState } from 'react';
import whatsappIcon from '../assets/whatsapp.svg';
import '../styles/Contact.css';
import Popup from './Popup';
const EMPTY = { name: '', email: '', message: '' };
const MAX_MESSAGE = 1000;

export default function Contact() {
  const [formData, setFormData] = useState(EMPTY);
  const [status, setStatus] = useState({ type: '', text: '' });
  const [sending, setSending] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus({ type: '', text: '' });

    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();

      if (res.ok && data.success) {
        setShowPopup(true);
        setFormData(EMPTY);
      } else {
        setStatus({ type: 'error', text: data.error || 'Something went wrong. Please try again.' });
      }
    } catch (err) {
      console.error(err);
      setStatus({ type: 'error', text: 'Could not send your message. Please try again in a moment.' });
    } finally {
      setSending(false);
    }
  };

  return (
    <main className="contact">
      <div className="contact-inner">
        <div className="contact-intro">
          <h1>Let’s build something.</h1>
          <p>Tell me about your project, your goals and your timeline.</p>
          <a className="contact-email" href="mailto:satyamk94162@gmail.com">
            satyamk94162@gmail.com
          </a>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label htmlFor="name">Your name</label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label htmlFor="email">Your email</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label htmlFor="message">Your message</label>
          <textarea
            id="message"
            name="message"
            rows="6"
            maxLength={MAX_MESSAGE}
            value={formData.message}
            onChange={handleChange}
            required
          />
          <span className="char-count">
            {formData.message.length}/{MAX_MESSAGE}
          </span>

          <button type="submit" disabled={sending}>
            {sending ? 'Sending…' : 'Send message'}
          </button>
          
          <p className={`form-status ${status.type}`} role="status">
            {status.text}
          </p>
        </form>
        
        <Popup open={showPopup} onClose={() => setShowPopup(false)} />
      </div>
      <div className="footer">
      <span className='whats-text'>WhatsApp Me</span>
      <div className="whatsapp-me">
          <a
            href="https://wa.me/918960018140"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contact me on WhatsApp"
          >
            <img src={whatsappIcon} alt="" />
          </a>
        </div>
      </div>
    </main>
  );
}