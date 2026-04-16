const About = () => {
  const features = [
    {
      icon: '🏥',
      title: 'State-of-the-Art Facility',
      description: 'Modern equipment and advanced technology for precise diagnosis and treatment'
    },
    {
      icon: '👨‍⚕️',
      title: 'Expert Dentists',
      description: 'Highly trained and experienced dental professionals committed to your care'
    },
    {
      icon: '😌',
      title: 'Painless Treatment',
      description: 'Advanced techniques ensuring comfortable and pain-free dental procedures'
    },
    {
      icon: '💰',
      title: 'Affordable Care',
      description: 'Competitive pricing without compromising on quality of treatment'
    },
  ]

  return (
    <section id="about" className="py-20 md:py-32 bg-white">
      <div className="container-wide">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Why Choose House of Smile?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We are committed to providing the highest quality dental care with a patient-centric approach
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="p-6 bg-gradient-to-br from-dental-50 to-smile-light rounded-xl hover:shadow-lg transition-shadow duration-300"
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Mission & Vision */}
        <div className="mt-20 grid md:grid-cols-2 gap-12">
          <div className="bg-gradient-to-br from-dental-600 to-dental-700 text-white rounded-2xl p-8 md:p-12">
            <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
            <p className="text-lg leading-relaxed mb-6">
              To provide accessible, high-quality dental care that helps our patients achieve and maintain beautiful, healthy smiles. We believe dental health is crucial to overall wellness.
            </p>
            <ul className="space-y-3">
              <li className="flex items-start">
                <span className="mr-3">✓</span>
                <span>Personalized treatment plans</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3">✓</span>
                <span>Latest dental techniques</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3">✓</span>
                <span>Patient comfort first</span>
              </li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-smile-light to-dental-50 border-2 border-dental-200 rounded-2xl p-8 md:p-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Values</h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-bold text-dental-600 mb-2">Excellence</h4>
                <p className="text-gray-600">We strive for excellence in every aspect of care we provide</p>
              </div>
              <div>
                <h4 className="font-bold text-dental-600 mb-2">Compassion</h4>
                <p className="text-gray-600">Understanding and empathy guide our interactions with patients</p>
              </div>
              <div>
                <h4 className="font-bold text-dental-600 mb-2">Integrity</h4>
                <p className="text-gray-600">Honest communication and ethical practices in all we do</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
