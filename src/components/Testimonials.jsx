import { assets, testimonialsData  } from "../assets/assets"

const Testimonials = () => {
  return (
    <div className="w-full py-10 px-6 my-20 mx-auto md:px-20 lg:px-32" id="#testimonials">
      <div className="text-center mb-5">
        <h1 className="text-4xl font-bold mb-2">Customer <span className="underline underline-offset-4 decoration-1 under font-light">Testimonials</span></h1>
        <p className="text-gray-500">Real Stories from those who found home with us</p>
      </div>
        <div className="flex justify-center flex-wrap gap-8">
        {testimonialsData.map((testimonial, index) => (
            <div key={index} className="max-w-[340px] border border-gray-200 rounded px-6 py-12 text-center shadow">
                <img src={testimonial.image} alt={testimonial.title} className="mx-auto rounded-full mb-4" />
                <h1 className="text-xl mb-2 text-gray-800 font-medium">{testimonial.name}</h1>
                <h1 className="text-sm mb-4 text-gray-500">{testimonial.title}</h1>

                <div className='flex gap-1 justify-center mb-4'>
                        {Array.from({length: testimonial.rating}, (_, index) => (
                            <img src={assets.star_icon} key={index}/>
                        ))}
                </div>

                <p className="text-sm text-gray-600">{testimonial.text}</p>
            </div>
        ))}
            

        </div>
    </div>
  )
}

export default Testimonials