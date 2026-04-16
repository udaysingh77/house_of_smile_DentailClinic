const Services = () => {
  const services = [
    {
      icon: '🦷',
      title: 'Root Canal Treatment',
      description: 'Advanced endodontic treatment to save infected teeth with minimal discomfort'
    },
    {
      icon: '✨',
      title: 'Teeth Cleaning',
      description: 'Professional cleaning and scaling to maintain optimal oral hygiene'
    },
    {
      icon: '👁️',
      title: 'Dental Implants',
      description: 'Permanent tooth replacement solution that looks and functions like natural teeth'
    },
    {
      icon: '😁',
      title: 'Teeth Whitening',
      description: 'Safe and effective whitening treatments for a brighter, whiter smile'
    },
    {
      icon: '🔧',
      title: 'Crowns & Bridges',
      description: 'Custom-made dental restorations to restore function and appearance'
    },
    {
      icon: '👶',
      title: 'Pediatric Dentistry',
      description: 'Gentle dental care specially designed for children of all ages'
    },
    {
      icon: '🦷',
      title: 'Tooth Extraction',
      description: 'Safe and efficient extraction procedures with post-operative care'
    },
    {
      icon: '😊',
      title: 'Orthodontics',
      description: 'Braces and aligners to straighten teeth and improve bite alignment'
    },
  ]

  return (
    <section id="services" className="py-20 md:py-32 bg-gray-50">
      <div className="container-wide">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive dental solutions for the whole family
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6 hover:translate-y-[-5px]"
            >
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <a href="#booking" className="btn-primary inline-block">
            Book Your Appointment Today
          </a>
        </div>
      </div>
    </section>
  )
}

export default Services
