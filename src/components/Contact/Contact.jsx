import { useState } from "react";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    let newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.includes("@")) {
      newErrors.email = "Enter a valid email";
    }

    if (formData.message.trim().length < 10) {
      newErrors.message =
        "Message must be at least 10 characters";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setStatus("Sending...");

      try {
        await fetch("/__forms.html", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams({
            "form-name": "contact",
            ...formData,
          }).toString(),
        });

        setStatus("✅ Message sent");

        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
        });
      } catch {
        setStatus("❌ Something went wrong, please try again");
      }

      setTimeout(() => {
        setStatus("");
      }, 3000);
    }
  };

  return (
    <section id="contact" className="contact-section">
      <h2>Get In Touch</h2>

      <p>Feel free to reach out to me!</p>

      <form
        id="contact-form"
        name="contact"
        method="POST"
        data-netlify="true"
        netlify-honeypot="bot-field"
        onSubmit={handleSubmit}
      >
        <input type="hidden" name="form-name" value="contact" />

        <p style={{ display: "none" }}>
          <label>
            Don&apos;t fill this out: <input name="bot-field" />
          </label>
        </p>

        <div className="form-group">
          <label>Name</label>

          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange}
          />

          {errors.name && (
            <span className="error-msg">
              {errors.name}
            </span>
          )}
        </div>

        <div className="form-group">
          <label>Email</label>

          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
          />

          {errors.email && (
            <span className="error-msg">
              {errors.email}
            </span>
          )}
        </div>

        <div className="form-group">
          <label>Subject</label>

          <select
            name="subject"
            value={formData.subject}
            onChange={handleChange}
          >
            <option value="">Select a topic</option>
            <option value="hire">I want to hire you</option>
            <option value="collaborate">
              I want to collaborate
            </option>
            <option value="other">Others</option>
          </select>
        </div>

        <div className="form-group">
          <label>Message</label>

          <textarea
            name="message"
            placeholder="Enter your message here"
            value={formData.message}
            onChange={handleChange}
          ></textarea>

          {errors.message && (
            <span className="error-msg">
              {errors.message}
            </span>
          )}
        </div>

        <button type="submit" className="send-btn">
          {status || "Send Message"}
        </button>
      </form>
    </section>
  );
}

export default Contact;