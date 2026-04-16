import { useState } from 'react'

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null)

  const faqs = [
    {
      question: 'How often should I visit the dentist?',
      answer: 'We recommend visiting for a regular check-up and cleaning every 6 months. However, if you have specific dental issues, more frequent visits may be necessary. Our dentists will advise you based on your individual needs.'
    },
    {
      question: 'Is your clinic\'s treatment really painless?',
      answer: 'Yes! We use modern techniques and advanced anesthetics to ensure painless treatment. Our priority is your comfort. We also use gentle handling and latest equipment to minimize any discomfort.'
    },
    {
      question: 'What should I do in case of a dental emergency?',
      answer: 'Call us immediately at 098706 11172. We provide emergency dental services and try to accommodate urgent cases. If it\'s after hours, follow basic first aid like applying cold compress and avoiding hard foods.'
    },
    {
      question: 'How long does a root canal treatment take?',
      answer: 'A typical root canal treatment takes 45 minutes to 1.5 hours, depending on the complexity. We may sometimes recommend multiple sessions for best results. Our team will inform you before starting the procedure.'
    },
    {
      question: 'What are the benefits of dental implants?',
      answer: 'Dental implants are a permanent replacement for missing teeth. They look and function like natural teeth, maintain jawbone structure, don\'t damage adjacent teeth, and have a high success rate of 95%+ when properly maintained.'
    },
    {
      question: 'Do you offer teeth whitening treatments?',
      answer: 'Yes, we offer professional teeth whitening services that are safe and effective. Professional whitening provides better results than over-the-counter products and is customized to your needs.'
    },
    {
      question: 'What are your working hours?',
      answer: 'We are open from 10:00 AM to 9:00 PM on weekdays and weekends. For emergencies, you can reach us by phone. Please call ahead to schedule your appointment.'
    },
    {
      question: 'Do you treat children?',
      answer: 'Absolutely! We have a specialized pediatric dentistry department. We make dental visits fun and comfortable for children. Regular check-ups from childhood help maintain lifelong dental health.'
    },
    {
      question: 'Is it safe to get dental work done during pregnancy?',
      answer: 'Routine dental work like cleaning is safe during pregnancy. Emergency dental treatment can also be done safely. However, we recommend informing us about your pregnancy so we can adjust our approach accordingly.'
    },
    {
      question: 'Do you provide payment plans?',
      answer: 'Yes, we offer flexible payment options to make quality dental care affordable for everyone. Please discuss with our staff about the payment plans available for your specific treatment.'
    },
  ]

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="py-20 md:py-32 bg-gray-50">
      <div className="container-wide">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Find answers to common questions about our services and dental care
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-dental-50 transition-colors"
              >
                <h3 className="text-left font-bold text-gray-900 text-lg">{faq.question}</h3>
                <span
                  className={`ml-4 flex-shrink-0 transition-transform duration-300 text-dental-600 text-2xl ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                >
                  ▼
                </span>
              </button>

              {openIndex === index && (
                <div className="px-6 py-4 bg-dental-50 border-t-2 border-dental-200">
                  <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Still Have Questions */}
        <div className="mt-16 text-center">
          <div className="inline-block bg-gradient-to-r from-dental-100 to-smile-light rounded-2xl p-8 max-w-2xl">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Still have questions?</h3>
            <p className="text-gray-600 mb-6">
              Don't hesitate to reach out! Our friendly team is always ready to help answer any questions you may have.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:+919870611172" className="btn-primary text-center">
                📞 Call Us
              </a>
              <a href="#booking" className="btn-secondary text-center">
                📧 Send Message
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FAQ
