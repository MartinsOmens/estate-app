import { useState, useEffect } from "react"
import { assets } from "../assets/assets"

const Navbar = () => {
    const [showMobileMenu, setShowMobileMenu] = useState(false);
    useEffect(() =>{
        if (showMobileMenu) {
            document.body.style.overflow = 'hidden';
        }else{
            document.body.style.overflow = 'auto';
        }

        return () =>{
            document.body.style.overflow = 'auto';
        }
    }, [showMobileMenu])



  return (
    <div className="absolute top-0 left-0 w-full z-10">
        <div className="w-full bg-transparent flex items-center justify-between px-6 py-4 md:px-20 lg:px-32">
            <img src={assets.logo} alt="" />
            <ul className="hidden md:flex gap-7 text-white">
                <li><a href="#header" className='cursor-pointer hover:text-gray-400'>Home</a></li>
                <li><a href="#about" className='cursor-pointer hover:text-gray-400'>About</a></li>
                <li><a href="#projects" className='cursor-pointer hover:text-gray-400'>Projects</a></li>
                <li><a href="#testimonials" className='cursor-pointer hover:text-gray-400'>Testimonials</a></li>
            </ul>

            <button className="hidden md:block px-8 py-2 bg-white cursor-pointer rounded-full">Sign Up</button>
            <img src={assets.menu_icon} alt="" className="w-7 cursor-pointer md:hidden" onClick={() => setShowMobileMenu(true)}/>
        </div>

         {/* ------------ mobile-menu ----------- */}
        <div className={`md:hidden ${showMobileMenu ? 'w-full fixed' : 'hidden'} top-0 right-0 bottom-0 bg-white transition-all`}>
            <div className='flex justify-end'>
                <img src={assets.cross_icon} alt=""  onClick={() => setShowMobileMenu(false)}/>
            </div>
            <ul className='flex flex-col items-center gap-2 mt-5 px-5  text-lg font-medium'>
                <a onClick={() => setShowMobileMenu(false)} href="#Home" className='px-4 py-2 rounded-full inline-block'>Home</a>
                <a onClick={() => setShowMobileMenu(false)} href="#About" className='px-4 py-2 rounded-full inline-block'>About</a>
                <a onClick={() => setShowMobileMenu(false)} href="#Projects" className='px-4 py-2 rounded-full inline-block'>Projects</a>
                <a onClick={() => seShowtMobileMenu(false)} href="#Testimonials" className='px-4 py-2 rounded-full inline-block'>Testimonials</a>
            </ul>
        </div>
        
        
    </div>
  )
}

export default Navbar