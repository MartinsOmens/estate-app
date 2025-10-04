import { assets } from "../assets/assets";

 
 function About(){
    return(
        <div className="w-full flex flex-col items-center justify-center p-14 md:px-20 lg:px-32 overflow-hidden" id="about">    
            <h1 className="text-4xl font-bold mb-2">About <span className="underline underline-offset-4 decoration-1 under font-light">Our Brand</span></h1>
            <p className="max-w-80 text-gray-500 text-center mb-8">Passionate About Properties, Dedicated to Your Vision</p>

            <div className="flex flex-col md:flex-row md:items-start md:gap-20">
                <img src={assets.brand_img} alt="" className="w-full max-w-lg sm:w-1/2"/>
                <div className="flex items-center flex-col sm:items-start mt-10 text-gray-600">
                   <div className="grid grid-cols-2 gap-6 w-full">
                     <div>
                        <h1 className="text-4xl font-medium text-gray-800">10+</h1>
                        <p>Year of Excellence</p>
                    </div>
                     <div>
                        <h1 className="text-4xl font-medium text-gray-800">12+</h1>
                        <p>Projects Completed</p>
                    </div>
                     <div>
                        <h1 className="text-4xl font-medium text-gray-800">20+</h1>
                        <p>Mn. Sq. Ft. Delivered</p>
                    </div>
                    <div>
                        <h1 className="text-4xl font-medium text-gray-800">25+</h1>
                        <p>Ongoing Projects</p>
                    </div>
                   </div>

                    <p className="my-10 max-w-lg">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Eos, corporis! Perspiciatis ipsa totam, dolorem error, minus assumenda facere et inventore ab ea dolor vel iure! Rerum, omnis. Adipisci, quisquam temporibus.</p>

                     <a href="#contact" className="rounded py-3 px-8 text-white bg-blue-500">Learn More</a>
                </div>
            </div>
        </div>
    )
 }

 export default About;