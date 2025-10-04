import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <div className="w-full bg-gray-900 pt-10 px-4 md:px-20 lg:px-30 overflow-hidden" id="footer">
       <div className="container mx-auto flex flex-col md:flex-row justify-between items-start text-gray-400">

        <div className="w-full md:w-1/3 mb-8 md:mb-0">
            <img src={assets.logo_dark} alt="" className="mb-3" />
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam soluta doloribus libero debitis necessitatibus illum porro hic aperiam culpa. Non autem consectetur neque officia voluptas, fugiat accusantium enim recusandae natus!</p>
        </div>

        <div className="w-full md:w-1/5 mb-8 md:mb-0">
            <h2 className="text-lg text-white font-bold mb-3">Company</h2>
            <ul className="flex flex-col space-y-2 mb-5">
                <li><a href="#header" className='hover:text-white'>Home</a></li>
                <li><a href="#about" className='hover:text-white'>About</a></li>
                <li><a href="#projects" className='hover:text-white'>Projects</a></li>
                <li><a href="#testimonials" className='hover:text-white'>Testimonials</a></li>
            </ul>
        </div>

        <div className="w-full md:w-1/3 mb-8 md:mb-0">
            <h2 className="text-lg text-white font-bold mb-4">Subscribe to your Newsletter</h2>
            <p className="max-w-80 mb-4">The latest news, articles and resources sent to your inbox weekly</p>
            <div className="flex items-center gap-2">
                <input type="email" placeholder="Enter your email" className="bg-gray-700 p-2 text-white focus:outline-none"/>
                <button className="bg-blue-600 text-white px-4 py-2 rounded cursor-pointer">Subscribe</button>
            </div>
        </div>

       </div>
        <div className="text-center text-gray-400 border-t border-gray-700 mt-10 py-4">
           Copyright 2025 @ GreatStack. All Right Reserved
        </div>

    </div>
  )
}

export default Footer