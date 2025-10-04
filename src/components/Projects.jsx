import { assets, projectsData } from "../assets/assets";

const Projects = () => {
  return (
    <div className="w-full py-10 px-6 my-20 mx-auto md:px-20 ld:px-32" id="projects">
        <div className="text-center">
            <h1 className="text-4xl font-bold mb-2">Projects<span className="underline underline-offset-4 decoration-1 under font-light">Completed</span></h1>
            <p className="max-w-80 text-gray-500 mx-auto mb-8">Crafting Spaces, Building Legacies-Explore Our Portfolio</p>
        </div>

        {/* --------Slider buttons ------------ */}
        <div className="flex justify-end w-full mb-8">
            <button className="bg-gray-200 p-3 mr-2 rounded"><img src={assets.left_arrow} alt="" /></button>
            <button className="bg-gray-200 p-3 rounded"><img src={assets.right_arrow} alt="" /></button>
        </div>

        {/* ------------ Projects Delivered------ */}

        <div className="overflow-hidden">
           <div className="flex gap-8">
            {projectsData.map((project, index) => (
                <div key={index} className="relative flex-shrink-0 w-full sm:w-1/4">
                    <img src={project.image} alt="" className="w-full h-auto mb-10"/>
               <div className="absolute left-0 right-0 bottom-5 flex justify-center">
                    <div className="bg-white w:3/4 px-4 py-2 rounded shadow">
                    <h2 className="text-xl text-gray-500 font-bold">{project.title}</h2>
                    <p className="text-gray-500 text-sm">{project.price} <span className="px-1">|</span> {project.location}</p>
                    </div>
                </div>
                </div>
                
            ))}
           </div>
        </div>

    </div>
  )
}

export default Projects;