import { useState } from 'react'

const empty = { name: '', email: '', subject: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(empty)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    // TODO: send `form` to your backend / email service here
    console.log('Contact form submitted:', form)
    setForm(empty)
  }

  return (
    <section className="section alt" id="contact">
      <div className="container contact-grid">
        <div className="contact-copy">
          <p className="eyebrow">CONTACT</p>
          <h2>Nemo enim ipsam voluptatem quia voluptas aspernatur</h2>
          <p>Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam.</p>
          <div className="contact-line"><span>✉</span>gobi@example.com</div>
          <div className="contact-line"><span>📞</span>077 000000</div>
          <div className="contact-line"><span>📍</span>A108 Adam Street, New York, NY 53502 2</div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <input type="text" name="name" placeholder="Your Name" aria-label="Your Name" value={form.name} onChange={handleChange} />
          <input type="email" name="email" placeholder="Your Email" aria-label="Your Email" value={form.email} onChange={handleChange} />
          <input type="text" name="subject" placeholder="Subject" aria-label="Subject" value={form.subject} onChange={handleChange} />
          <textarea name="message" placeholder="Message" aria-label="Message" value={form.message} onChange={handleChange} />
          <button type="submit">Submit Message</button>
        </form>
      </div>
    </section>
  )
}
