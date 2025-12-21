import { useState } from "react";
import {
  FaTelegramPlane,
  FaLinkedin,
  FaWhatsapp,
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaEnvelope,
  FaGithub,
} from "react-icons/fa";
import "./Contact.css";


export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(`${API_URL}/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to send message");
      }

      alert("✅ Message sent successfully!");

      setForm({ name: "", email: "", phone: "", message: "" });
    } catch (error) {
      console.error("❌ Contact form error:", error);
      alert("❌ Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="contact-section">
      <h2 className="contact-title">
        Get In <span>Touch</span>
      </h2>

      <div className="contact-unified">
        {/* LEFT SIDE */}
        <div className="contact-left">
          <h3>Let’s Talk</h3>

          <p>
            Email:
            <span> Sisay@braveseedeth.com</span>
          </p>

          <p>
            Phone:
            <span> +251 973 79 97 79 / +251 704 79 81 79</span>
          </p>

          <div className="contact-icons">
            <SocialLink href="https://t.me/time_know" icon={<FaTelegramPlane />} />
            <SocialLink href="#" icon={<FaLinkedin />} />
            <SocialLink href="https://wa.me/251973799779" icon={<FaWhatsapp />} />
            <SocialLink href="#" icon={<FaFacebook />} />
            <SocialLink href="#" icon={<FaTwitter />} />
            <SocialLink href="#" icon={<FaInstagram />} />
            <SocialLink href="mailto:Sisay@braveseedeth.com" icon={<FaEnvelope />} />
            <SocialLink href="https://github.com/sisaytibebu/" icon={<FaGithub />} />
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="contact-right">
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={form.email}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              value={form.phone}
              onChange={handleChange}
            />

            <textarea
              name="message"
              placeholder="Your Message"
              value={form.message}
              onChange={handleChange}
              required
            />

            <button type="submit" disabled={loading}>
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </div>

      <footer className="contact-footer">
        © {new Date().getFullYear()} braveseedeth.com. All rights reserved.
      </footer>
    </section>
  );
}

/* SOCIAL ICON COMPONENT */
function SocialLink({ href, icon }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="social-link">
      {icon}
    </a>
  );
}
