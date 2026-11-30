import { useState } from 'react'
import { FiMail, FiMapPin, FiPhone, FiSend } from 'react-icons/fi'
import { contactAPI } from '../services/api'
import { toast } from 'react-toastify'
import './Contact.css'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      await contactAPI.submit({ ...formData, form_type: 'contact', nickname: e.target.nickname?.value })
      toast.success('Message sent! We\'ll get back to you soon.')
      setFormData({ name: '', email: '', subject: '', message: '' })
    } catch (error) {
      toast.error('Failed to send message. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="contact-page">
      <div className="container">
        <div className="contact-header">
          <h1>Get in <span className="text-gradient">Touch</span></h1>
          <p>Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
        </div>

        <div className="contact-layout">
          <div className="contact-info">
            <div className="info-card">
              <FiMail className="info-icon" />
              <h3>Email</h3>
              <p>customerservice@nothingelsesolutions.com</p>
            </div>

            <div className="info-card">
              <FiMapPin className="info-icon" />
              <h3>Location</h3>
              <p>United States</p>
            </div>

            <div className="info-card">
              <FiPhone className="info-icon" />
              <h3>Support</h3>
              <p>Dedicated support</p>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            {/* Honeypot: hidden from people, bots fill it in */}
            <input type="text" name="nickname" tabIndex={-1} autoComplete="off" aria-hidden="true"
              style={{ position: 'absolute', left: '-10000px', width: 1, height: 1, opacity: 0 }} />
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="form-input"
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="form-input"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Subject</label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className="form-input"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                className="form-textarea"
                rows="6"
                required
              ></textarea>
            </div>

            <button 
              type="submit" 
              className="btn btn-primary btn-lg"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Sending...' : 'Send Message'} <FiSend />
            </button>
          </form>
        </div>

        <section className="data-deletion" id="delete-data" aria-labelledby="data-deletion-title">
          <h2 id="data-deletion-title">Delete your <span className="text-gradient">Boroughline</span> data</h2>
          <p>
            Email{' '}
            <a href="mailto:customerservice@nothingelsesolutions.com?subject=Delete%20my%20data">customerservice@nothingelsesolutions.com</a>
            {' '}with the subject &quot;Delete my data&quot;.
          </p>
          <dl>
            <div>
              <dt>App and purchase records</dt>
              <dd>
                Include your RevenueCat ID. Copy it from Settings &gt; Privacy &amp; Data Policy
                before you uninstall the app.
              </dd>
            </div>
            <div>
              <dt>Support messages</dt>
              <dd>Email us from the address you used to contact us.</dd>
            </div>
          </dl>
          {/* Full page load: the live policy is a static page, and the router doesn't scroll to #delete-data */}
          <p>
            If you can&apos;t find your ID,{' '}
            <a href="/boroughline/privacy-policy#delete-data">see the full steps</a>.
          </p>
        </section>
      </div>
    </div>
  )
}

export default Contact
