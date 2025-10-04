
const Contact = () => {
  return (
    <div className="w-full py-8 px-3 md:px-20 lg:px-32" id="contact">
        <div className="text-center">
        <h1 className="text-4xl font-bold mb-3">Contact <span className="underline underline-offset-4 decoration-1 under font-light">With Us</span></h1>
        <p className="text-gray-500 max-w-80 mx-auto">Ready to Make a Move? Let's Build Your Furture Together</p>
        </div>

        <form action="" className="max-w-2xl mx-auto pt-8 text-gray-600">
            <div className="w-full flex items-center justify-center gap-8">
                <div className="w-full md:w-1/2 text-left">
                    Your name
                    <input type="text" placeholder='Your Name' className='w-full border border-gray-300 rounded px-4 py-3 mt-2 overflow-hidden focus:outline-none' required/>
                </div>

                 <div className="w-full md:w-1/2 text-left md:pl-1/4">
                    Your Email
                    <input type="email" placeholder='Your Email' className='w-full border border-gray-300 rounded px-4 py-3 mt-2 overflow-hidden focus:outline-none' required/>
                </div>
            </div>
             <div className='my-6 text-left'>
                Message
                <textarea className='w-full border border-gray-300 rounded mt-2 py-3 px-4 h-48 resize-none focus:outline-none' 
                name="Message" placeholder='Message' required></textarea>
            </div>

            <button className='block mx-auto rounded py-3 px-8 text-white bg-blue-500'>Send Message</button>
        </form>
    </div>
  )
}

export default Contact