import { useState } from "react";
import { MapPin, Phone, Mail, Send, Clock } from "lucide-react";
import SectionHeader from "../components/common/SectionHeader/SectionHeader";
import "./Contact.css";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: "", email: "", phone: "", subject: "", message: "" });
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <div className="contact-page">
      <section className="contact-hero">
        <div className="container">
          <SectionHeader
            subtitle="GET IN TOUCH"
            title="We'd Love to Hear From You"
            description="Have a question about a property or need help with your search? Reach out and our team will get back to you shortly."
          />
        </div>
      </section>

      <section className="contact-content section-padding">
        <div className="container contact-grid">
          <div className="contact-info">
            <h3>Contact Information</h3>
            <p>
              Prefer to talk directly? Use any of the channels below or fill out
              the form and we&apos;ll respond as soon as possible.
            </p>

            <div className="info-items">
              <div className="info-item">
                <div className="info-icon">
                  <MapPin size={20} />
                </div>
                <div>
                  <strong>Office Address</strong>
                  <span>Lagos, Nigeria</span>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon">
                  <Phone size={20} />
                </div>
                <div>
                  <strong>Phone</strong>
                  <a href="tel:+2348000000000">+234 800 000 0000</a>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon">
                  <Mail size={20} />
                </div>
                <div>
                  <strong>Email</strong>
                  <a href="mailto:info@homefinder.com">info@homefinder.com</a>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon">
                  <Clock size={20} />
                </div>
                <div>
                  <strong>Working Hours</strong>
                  <span>Mon – Sat: 9:00 AM – 6:00 PM</span>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-wrap">
            <form className="contact-form" onSubmit={handleSubmit}>
              <h3>Send us a Message</h3>

              {submitted && (
                <div className="form-success">
                  Thank you! Your message has been sent successfully.
                </div>
              )}

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    className="form-control"
                    placeholder="Your name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className="form-control"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone">Phone</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    className="form-control"
                    placeholder="+234..."
                    value={form.phone}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    className="form-control"
                    placeholder="How can we help?"
                    value={form.subject}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  className="form-control"
                  rows={5}
                  placeholder="Tell us more about your inquiry..."
                  value={form.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary submit-btn">
                <Send size={18} />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
