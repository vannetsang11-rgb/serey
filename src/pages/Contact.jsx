import { useState } from "react";
import "./Pages.css";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    // In a real app this would send the data to a server.
    console.log(form);
    setSent(true);
  }

  return (
    <div className="page">
      <h2>Contact</h2>

      <ul className="contact-info">
        <li><strong>Phone:</strong> +855 71 311 3852</li>
        <li><strong>Email:</strong> sokserey716@gmail.com</li>
        <li><strong>Address:</strong> #33E, 261st, Sangkat Boeng Salang, Khan Toul Kork, Phnom Penh</li>
      </ul>

      {sent ? (
        <p className="success">Thanks for your message! I'll get back to you soon.</p>
      ) : (
        <form onSubmit={handleSubmit} className="contact-form">
          <label>
            Name
            <input type="text" name="name" value={form.name} onChange={handleChange} required />
          </label>
          <label>
            Email
            <input type="email" name="email" value={form.email} onChange={handleChange} required />
          </label>
          <label>
            Message
            <textarea name="message" rows="5" value={form.message} onChange={handleChange} required />
          </label>
          <button type="submit">Send Message</button>
        </form>
      )}
    </div>
  );
}

export default Contact;
