const Footer = () => {
  const currentYear = new Date().getFullYear()
  const phone = import.meta.env.VITE_CLINIC_PHONE
  const email = import.meta.env.VITE_CLINIC_EMAIL
  const whatsapp = import.meta.env.VITE_CLINIC_WHATSAPP

  return (
    <footer className="bg-gray-900 text-gray-100">
      {/* Main Footer */}
      <div className="container-wide py-16 md:py-20">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Clinic Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-dental-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold">😊</span>
              </div>
              <h3 className="text-xl font-bold">House of Smile</h3>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Your trusted dental clinic in Kandivali, committed to providing quality, painless dental care for the whole family.
            </p>
            <div className="flex space-x-4">
              <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-dental-400 transition-colors">
                WhatsApp
              </a>
              <a href={`tel:${phone}`} className="text-gray-400 hover:text-dental-400 transition-colors">
                Call
              </a>
              <a href={`mailto:${email}`} className="text-gray-400 hover:text-dental-400 transition-colors">
                Email
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="#home" className="text-gray-400 hover:text-dental-400 transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#services" className="text-gray-400 hover:text-dental-400 transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#booking" className="text-gray-400 hover:text-dental-400 transition-colors">
                  Book Appointment
                </a>
              </li>
              <li>
                <a href="#reviews" className="text-gray-400 hover:text-dental-400 transition-colors">
                  Reviews
                </a>
              </li>
              <li>
                <a href="#faq" className="text-gray-400 hover:text-dental-400 transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-400 hover:text-dental-400 transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold mb-6">Services</h4>
            <ul className="space-y-3 text-sm">
              <li className="text-gray-400 hover:text-dental-400 transition-colors cursor-pointer">
                Root Canal Treatment
              </li>
              <li className="text-gray-400 hover:text-dental-400 transition-colors cursor-pointer">
                Teeth Cleaning
              </li>
              <li className="text-gray-400 hover:text-dental-400 transition-colors cursor-pointer">
                Dental Implants
              </li>
              <li className="text-gray-400 hover:text-dental-400 transition-colors cursor-pointer">
                Teeth Whitening
              </li>
              <li className="text-gray-400 hover:text-dental-400 transition-colors cursor-pointer">
                Crowns & Bridges
              </li>
              <li className="text-gray-400 hover:text-dental-400 transition-colors cursor-pointer">
                Pediatric Dentistry
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold mb-6">Contact Info</h4>
            <ul className="space-y-4 text-sm">
              <li>
                <p className="text-gray-500">Phone</p>
                <a href={`tel:${phone}`} className="text-gray-400 hover:text-dental-400 transition-colors">
                  {phone}
                </a>
              </li>
              <li>
                <p className="text-gray-500">Email</p>
                <a href={`mailto:${email}`} className="text-gray-400 hover:text-dental-400 transition-colors break-all">
                  {email}
                </a>
              </li>
              <li>
                <p className="text-gray-500">Hours</p>
                <p className="text-gray-400">
                  10:00 AM - 9:00 PM<br />
                  All days open
                </p>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 py-8"></div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © {currentYear} House of Smile Dental Clinic. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm">
            <a href="#" className="text-gray-400 hover:text-dental-400 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-400 hover:text-dental-400 transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-gray-400 hover:text-dental-400 transition-colors">
              Disclaimer
            </a>
          </div>
        </div>
      </div>

      {/* Floating CTA */}
      <div className="fixed bottom-6 right-6 z-40 flex gap-3">
        <a
          href={`https://wa.me/${whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full flex items-center justify-center shadow-lg transition-all hover:scale-110"
          title="Chat on WhatsApp"
        >
          <span className="text-2xl">💬</span>
        </a>
        <a
          href={`tel:${phone}`}
          className="w-14 h-14 bg-dental-600 hover:bg-dental-700 text-white rounded-full flex items-center justify-center shadow-lg transition-all hover:scale-110"
          title="Call Us"
        >
          <span className="text-2xl">📞</span>
        </a>
      </div>
    </footer>
  )
}

export default Footer
