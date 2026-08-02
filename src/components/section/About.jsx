import {RevealOnScroll} from '../RevealOnScroll'

export const About = () => {
    const frontendSkills = [
        "React",
        "Next.js",
        "Tailwind CSS",
        "JavaScript",
        "HTML",
    ]

    const backendSkills = [
        "Node.js",
        "Express.js",
        "MongoDB",
        "PostgreSQL",
        "Java"
    ]

    return (
        <section id="about" className="min-h-screen flex items-center justify-center py-20">
            <RevealOnScroll>
            <div className="max-w-3xl mx-auto px-4">
                <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 text-center bg-clip-text text-transparent">
                    About Me
                </h2>
                <div className="rounded-xl p-8 border-white/10 border hover:-translate-y-1 transition-all">
                    <p className="text-gray-300 mb-6">
                        I'm a passionate web developer with experience in building responsive and interactive web applications. I enjoy working with modern technologies and continuously learning new skills to improve my craft.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
                            <h3 className="text-xl font-bold mb-4">
                                Frontend
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {frontendSkills.map((skill, index) => (
                                    <span key={index} className="bg-blue-500/10 text-blue-500 px-3 py-1 rounded-full text-sm hover:bg-blue-500/20
                                    hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition
                                    ">
                                        {skill}
                                    </span>
                                ))}

                            </div>
                        </div>
                        <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
                            <h3 className="text-xl font-bold mb-4">
                                Backend
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {backendSkills.map((skill, index) => (
                                    <span key={index} className="bg-blue-500/10 text-blue-500 px-3 py-1 rounded-full text-sm hover:bg-blue-500/20
                                    hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition
                                    ">
                                        {skill}
                                    </span>
                                ))}

                            </div>
                        </div>
                    </div>
                </div>


                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                    <div className="rounded-xl p-6 hover:-translate-y-1 transition-all border-white/10 border">
                        <h3 className="text-xl font-bold mb-4">
                            Education
                        </h3>
                        <ul className="list-disc list-inside text-gray-300 space-y-2">
                            <li>
                                <strong>Bachelor's Degree in Computer Science</strong> Karatina University, Kenya (2018 - 2022)
                            </li>
                            <li>
                                Relevant coursework: Data Structures, Algorithms, Web Development, Database Systems
                            </li>
                        </ul>
                    </div>
                    <div className="rounded-xl p-6 hover:-translate-y-1 transition-all border-white/10 border">
                        <h3 className="text-xl font-bold mb-4">
                            Work Experience
                        </h3>
                        <div className="space-y-4 text-gray-300">
                            <div className="mb-2">
                                <h4 className="font-semi-bold">Software Engineer at Ol-Digital Limited (2022-present)</h4>
                                <p>Responsible for the development and maintenance of the company's web applications, including the creation of new features and integration of third-party APIs.</p>
                            </div>
                            <div className="mb-2">
                                <h4 className="font-semi-bold">Apprentice at Ol-Digital Limited(2016-present)</h4>
                                <p>Worked on the development of a mobile application for the company's customers.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            </RevealOnScroll>
        </section>
    )
}