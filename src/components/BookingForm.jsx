import { useState } from 'react'
import emailjs from '@emailjs/browser'

const BookingForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    date: '',
    message: ''
  })

  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const clinicEmail = import.meta.env.VITE_CLINIC_EMAIL
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

  const services = [
    'Root Canal Treatment',
    'Teeth Cleaning',
    'Dental Implants',
    'Teeth Whitening',
    'Crowns & Bridges',
    'Pediatric Dentistry',
    'Tooth Extraction',
    'Orthodontics',
  ]

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    setError('')
  }

  const validateForm = () => {
    if (!formData.name.trim()) {
      setError('Name is required')
      return false
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      setError('Valid email is required')
      return false
    }
    if (!formData.phone.trim()) {
      setError('Phone number is required')
      return false
    }
    if (!formData.service) {
      setError('Please select a service')
      return false
    }
    if (!formData.date) {
      setError('Please select a preferred date')
      return false
    }
    return true
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validateForm()) return

    setLoading(true)
    setError('')

    try {
      // Initialize EmailJS if not already done
      if (!window.emailjsInitialized) {
        emailjs.init(publicKey)
        window.emailjsInitialized = true
      }

      // Send email using EmailJS
      const response = await emailjs.send(serviceId, templateId, {
        to_email: clinicEmail,
        patient_name: formData.name,
        patient_email: formData.email,
        patient_phone: formData.phone,
        service: formData.service,
        preferred_date: formData.date,
        message: formData.message || 'No additional message',
        reply_to: formData.email,
      })

      if (response.status === 200) {
        setSuccess(true)
        setFormData({
          name: '',
          email: '',
          phone: '',
          service: '',
          date: '',
          message: ''
        })
        setTimeout(() => setSuccess(false), 5000)
      }
    } catch (err) {
      setError('Failed to send booking request. Please try again or call us directly.')
      console.error('EmailJS error:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="booking" className="py-20 md:py-32 bg-gradient-to-br from-dental-50 to-smile-light">
      <div className="container-wide">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Book Your Appointment
            </h2>
            <p className="text-xl text-gray-600">
              Fill the form below and we'll confirm your appointment
            </p>
          </div>

          <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
            {/* Success Message */}
            {success && (
              <div className="mb-6 p-4 bg-green-50 border-2 border-green-500 rounded-lg">
                <h3 className="font-bold text-green-700 mb-2">✓ Booking Request Sent!</h3>
                <p className="text-green-600">
                  Thank you for your booking request. Our team will contact you within 24 hours to confirm your appointment.
                </p>
              </div>
            )}

            {/* Error Message */}
            {error && (
              <div className="mb-6 p-4 bg-red-50 border-2 border-red-500 rounded-lg">
                <p className="text-red-600 font-semibold">⚠️ {error}</p>
              </div>
            )}

            {/* Form Fields */}
            <div className="space-y-6">
              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-dental-600 transition-colors"
                  placeholder="John Doe"
                  required
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-dental-600 transition-colors"
                  placeholder="john@example.com"
                  required
                />
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-dental-600 transition-colors"
                  placeholder="+91 98706 11172"
                  required
                />
              </div>

              {/* Service */}
              <div>
                <label htmlFor="service" className="block text-sm font-semibold text-gray-700 mb-2">
                  Select Service <span className="text-red-500">*</span>
                </label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-dental-600 transition-colors"
                  required
                >
                  <option value="">Choose a service...</option>
                  {services.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </div>

              {/* Date */}
              <div>
                <label htmlFor="date" className="block text-sm font-semibold text-gray-700 mb-2">
                  Preferred Date <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-dental-600 transition-colors"
                  required
                />
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                  Additional Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="4"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-dental-600 transition-colors resize-none"
                  placeholder="Tell us about your dental concerns or preferences..."
                ></textarea>
              </div>

              {/* Privacy Notice */}
              <p className="text-xs text-gray-500 italic">
                By submitting this form, you agree to our privacy policy. Your information will be used only to process your appointment.
              </p>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className={`w-full btn-primary py-4 text-lg font-bold mt-8 ${
                loading ? 'opacity-70 cursor-not-allowed' : ''
              }`}
            >
              {loading ? '📤 Sending...' : '📤 Send Booking Request'}
            </button>

            {/* Alternative Contact */}
            <div className="mt-6 text-center text-gray-600">
              <p className="text-sm">
                Prefer to call? We're here to help!
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

export default BookingForm
