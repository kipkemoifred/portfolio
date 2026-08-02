import {RevealOnScroll} from '../RevealOnScroll'

export const Projects = () => {
    return (
        <section 
        id="projects" 
        className="min-h-screen flex items-center justify-center py-20">
            <RevealOnScroll>
            <div className="max-w-5xl mx-auto px-4">
                <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 text-center bg-clip-text text-transparent">
                    Featured Projects
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="rounded-xl p-6 hover:-translate-y-1 transition-all border-white/10 border hove:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all">
                        <h3 className="text-xl font-bold mb-2">
                            Miliki Backend
                        </h3>
                        <p className="text-gray-300 mb-4">
                            Developed a robust backend for Miliki, a platform that connects users with local service providers. Implemented RESTful APIs, user authentication, and data management using Node.js and MongoDB.
                        </p>
                        <div>
                            {["Cuba-Platform","React","Flutter"].map((tech, index) => (
                              <span key={index} className="bg-blue-500/10 text-blue-500 px-3 py-1 rounded-full text-sm hover:bg-blue-500/20
                                    hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition
                                    ">
                                        {tech}
                                    </span>
                            ))}
                        </div>
                        <div className="flex justify-between items-center mt-4">
                            <a href="#" className="text-blue-400 hover:text-blue-300 transition-colors my-4">
                                View Project
                            </a>
                        </div>
                    </div>
                    <div className="rounded-xl p-6 hover:-translate-y-1 transition-all border-white/10 border">
                        <h3 className="text-xl font-bold mb-4">
                            Lango Android TMS and Launcher App
                        </h3>
                        <p className="text-gray-300 mb-4">
                            Developed a mobile application for Android devices that allows users to access and download content from the Lango platform. Implemented Android Studio, Kotlin, and Retrofit for API integration.
                        </p>
                         <div>
                            {["Java","Kotlin","Retrofit","websocket"].map((tech, index) => (
                              <span key={index} className="bg-blue-500/10 text-blue-500 px-3 py-1 rounded-full text-sm hover:bg-blue-500/20
                                    hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition
                                    ">
                                        {tech}
                                    </span>
                            ))}
                        </div>
                        <div className="flex justify-between items-center mt-4">
                            <a href="#" className="text-blue-400 hover:text-blue-300 transition-colors my-4">
                                View Project
                            </a>
                        </div>                        
                    </div>
                    <div className="rounded-xl p-6 hover:-translate-y-1 transition-all border-white/10 border">
                        <h3 className="text-xl font-bold mb-4">
                           LangoPass USSD
                        </h3>
                        <p className="text-gray-300 mb-4">
                            Developed a USSD application for LangoPass, enabling users to access services via USSD codes. Implemented backend logic, session management, and integration with telecom APIs to provide seamless user experience.
                        </p>  
                         <div>
                            {["Elixir","Phoenix","PostgreSQL"].map((tech, index) => (
                              <span key={index} className="bg-blue-500/10 text-blue-500 px-3 py-1 rounded-full text-sm hover:bg-blue-500/20
                                    hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition
                                    ">
                                        {tech}
                                    </span>
                            ))}
                        </div>
                        <div className="flex justify-between items-center mt-4">
                            <a href="#" className="text-blue-400 hover:text-blue-300 transition-colors my-4">
                                View Project
                            </a>
                        </div>                      
                    </div>

                     <div className="rounded-xl p-6 hover:-translate-y-1 transition-all border-white/10 border">
                        <h3 className="text-xl font-bold mb-4">
                           Mobile Banking Bill Payment Service and Transaction Service
                        </h3>
                        <p className="text-gray-300 mb-4">
                            Developed mobile banking services for bill payment and transactions, enabling users to perform financial operations securely and efficiently. Implemented backend logic, transaction management, and integration with banking APIs to provide seamless user experience.
                        </p>    
                         <div>
                            {["Spring Boot","Java","PostgreSQL","Kafka"].map((tech, index) => (
                              <span key={index} className="bg-blue-500/10 text-blue-500 px-3 py-1 rounded-full text-sm hover:bg-blue-500/20
                                    hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition
                                    ">
                                        {tech}
                                    </span>
                            ))}
                        </div>
                        <div className="flex justify-between items-center mt-4">
                            <a href="#" className="text-blue-400 hover:text-blue-300 transition-colors my-4">
                                View Project
                            </a>
                        </div>                    
                    </div>
                </div>
            </div>
            </RevealOnScroll>
        </section>
    )
}   