const Hero = () => {
  const phone = import.meta.env.VITE_CLINIC_PHONE
  const whatsapp = import.meta.env.VITE_CLINIC_WHATSAPP

  return (
    <section id="home" className="relative bg-gradient-to-br from-dental-50 to-smile-light py-20 md:py-32">
      <div className="container-wide">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="fade-in">
            <div className="inline-block bg-dental-100 text-dental-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
              ⭐ 4.9 Rated Clinic (75 Reviews)
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
              Your Smile,<br />
              <span className="text-dental-600">Our Priority</span>
            </h1>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Welcome to House of Smile Dental Clinic - where expert care meets compassionate service. Experience painless, professional dental treatment from our highly skilled team in Kandivali, Mumbai.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <a href="#booking" className="btn-primary text-center">
                📅 Book Appointment
              </a>
              <a
                href={`https://wa.me/${whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-center"
              >
                💬 WhatsApp Us
              </a>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-gray-200">
              <div>
                <p className="text-3xl font-bold text-dental-600">75+</p>
                <p className="text-gray-600 text-sm">Happy Patients</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-dental-600">10+</p>
                <p className="text-gray-600 text-sm">Years Experience</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-dental-600">100%</p>
                <p className="text-gray-600 text-sm">Painless Care</p>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="fade-in hidden md:block">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-dental-200 to-dental-100 rounded-3xl transform rotate-6"></div>
              <div className="relative bg-gradient-to-br from-dental-100 to-dental-50 rounded-3xl overflow-hidden shadow-xl">
                <div className="aspect-square bg-gradient-to-br from-dental-400 to-dental-600 flex items-center justify-center">
                  <div className="text-center">
                    <span className="text-9xl">😁</span>
                    <p className="text-white font-bold text-2xl mt-4">Perfect Smile!</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Element */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-dental-100 rounded-full -mr-48 -mt-48 opacity-30"></div>
    </section>
  )
}

export default Hero
