const Reviews = () => {
  const reviews = [
    {
      name: 'Narendra Solanki',
      rating: 5,
      text: 'I underwent dental cleaning procedure which went very smoothly and totally painless. The doctor is highly skilled and helps us to understand the root cause of our dental issues. The staff is also highly trained and very friendly.',
      time: '1 month ago'
    },
    {
      name: 'Jay Rajput',
      rating: 5,
      text: 'I had a very good experience with my dental root canal treatment. The procedure was done smoothly and professionally. Highly recommend this clinic!',
      time: '3 months ago'
    },
    {
      name: 'Ashok Chauhan',
      rating: 5,
      text: 'Dr. Abhishek did my dad\'s teeth transplant, and the entire process was handled very professionally. He explained everything clearly, gave proper instructions for medicines, and followed up regularly.',
      time: '5 months ago'
    },
    {
      name: 'Priya Sharma',
      rating: 5,
      text: 'Experience was great and pain free. Doctor and staff were professional and made me feel comfortable. Will definitely come back!',
      time: '2 months ago'
    },
    {
      name: 'Rajesh Kumar',
      rating: 5,
      text: 'Excellent dental care. Dr. did an excellent job on my tooth. Very reasonable charges and friendly staff. 10/10 would recommend!',
      time: '3 weeks ago'
    },
    {
      name: 'Ananya Singh',
      rating: 5,
      text: 'The best dental clinic in Kandivali! From the moment I walked in, I felt welcomed. The team is knowledgeable and compassionate.',
      time: '1 week ago'
    },
  ]

  const StarRating = ({ rating }) => {
    return (
      <div className="flex gap-1">
        {[...Array(5)].map((_, i) => (
          <span key={i} className={i < rating ? 'text-yellow-400' : 'text-gray-300'}>
            ⭐
          </span>
        ))}
      </div>
    )
  }

  return (
    <section id="reviews" className="py-20 md:py-32 bg-white">
      <div className="container-wide">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            What Our Patients Say
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Trusted by 75+ happy patients in Mumbai
          </p>
          <div className="flex items-center justify-center gap-3 mt-6">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-2xl">⭐</span>
              ))}
            </div>
            <span className="text-2xl font-bold text-gray-900">4.9</span>
            <span className="text-gray-600">(75 Reviews)</span>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h4 className="font-bold text-gray-900">{review.name}</h4>
                  <p className="text-xs text-gray-500">{review.time}</p>
                </div>
              </div>
              <StarRating rating={review.rating} />
              <p className="text-gray-700 leading-relaxed mt-4">{review.text}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center bg-gradient-to-r from-dental-50 to-smile-light rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Join Our Satisfied Patients</h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Experience the same quality care and professional service that has made us the most trusted dental clinic in Kandivali
          </p>
          <a href="#booking" className="btn-primary inline-block">
            Schedule Your Visit Today
          </a>
        </div>
      </div>
    </section>
  )
}

export default Reviews
