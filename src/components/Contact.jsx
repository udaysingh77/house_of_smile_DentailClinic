const Contact = () => {
  const phone = import.meta.env.VITE_CLINIC_PHONE
  const email = import.meta.env.VITE_CLINIC_EMAIL
  const address = import.meta.env.VITE_CLINIC_ADDRESS
  const mapEmbedUrl = import.meta.env.VITE_MAP_EMBED_URL
  const whatsapp = import.meta.env.VITE_CLINIC_WHATSAPP

  const contactMethods = [
    {
      icon: '📞',
      title: 'Call Us',
      value: phone,
      action: `tel:${phone}`,
      actionText: 'Call Now'
    },
    {
      icon: '💬',
      title: 'WhatsApp',
      value: whatsapp,
      action: `https://wa.me/${whatsapp}`,
      actionText: 'Chat on WhatsApp'
    },
    {
      icon: '📧',
      title: 'Email',
      value: email,
      action: `mailto:${email}`,
      actionText: 'Send Email'
    },
    {
      icon: '📍',
      title: 'Visit Us',
      value: address,
      action: '#map',
      actionText: 'View on Map'
    }
  ]

  return (
    <section id="contact" className="py-20 md:py-32 bg-white">
      <div className="container-wide">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Get In Touch
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're here to help! Reach out using any of these methods
          </p>
        </div>

        {/* Contact Methods Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {contactMethods.map((method, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-dental-50 to-smile-light rounded-xl p-6 hover:shadow-lg transition-all duration-300"
            >
              <div className="text-5xl mb-4">{method.icon}</div>
              <h3 className="font-bold text-gray-900 mb-2">{method.title}</h3>
              <p className="text-gray-600 text-sm mb-4 break-all">{method.value}</p>
              <a
                href={method.action}
                target={method.action.startsWith('http') ? '_blank' : '_self'}
                rel={method.action.startsWith('http') ? 'noopener noreferrer' : ''}
                className="inline-block text-dental-600 font-semibold hover:text-dental-700 transition-colors text-sm"
              >
                {method.actionText} →
              </a>
            </div>
          ))}
        </div>

        {/* Hours of Operation */}
        <div className="mb-16 max-w-3xl mx-auto bg-gradient-to-r from-dental-50 to-smile-light rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Hours of Operation</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="font-semibold text-gray-900 mb-4">Weekdays & Weekends</p>
              <div className="space-y-2 text-gray-700">
                <p>🕙 Opens at: <span className="font-bold">10:00 AM</span></p>
                <p>🕘 Closes at: <span className="font-bold">9:00 PM</span></p>
              </div>
            </div>
            <div className="bg-dental-100 rounded-lg p-4">
              <p className="text-sm text-gray-700">
                <strong>Note:</strong> We recommend calling ahead to schedule your appointment to avoid waiting times.
              </p>
            </div>
          </div>
        </div>

        {/* Map Section */}
        <div id="map" className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Location</h3>
          <div className="rounded-xl overflow-hidden shadow-lg h-96">
            <iframe
              src={mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="House of Smile Location"
            ></iframe>
          </div>
        </div>

        {/* Address Card */}
        <div className="max-w-2xl mx-auto bg-gradient-to-br from-dental-600 to-dental-700 text-white rounded-2xl p-8">
          <h3 className="text-2xl font-bold mb-4">Our Address</h3>
          <p className="text-lg leading-relaxed mb-6">
            {address}
          </p>
          <p className="text-dental-100 mb-6">
            📍 Opposite Bhagwati Hotel, Charkop Sector 3, Kandivali West
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(address)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white hover:bg-gray-100 text-dental-600 font-bold py-3 px-6 rounded-lg transition-colors text-center"
            >
              Open in Google Maps
            </a>
            <a
              href={`https://wa.me/${whatsapp}?text=Hi%2C%20I%20would%20like%20to%20book%20an%20appointment`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg transition-colors text-center"
            >
              Message on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
