
import {RevealOnScroll} from '../RevealOnScroll'

export const Contact = () => {
    return (
        <section id="contact" className="min-h-screen flex items-center justify-center py-20">
            <RevealOnScroll>
            <div className="max-w-3xl mx-auto px-4">
                <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 text-center bg-clip-text text-transparent">
                    Contact Me
                </h2>
                <p className="text-lg max-w-lg mx-auto mb-8 text-gray-400 text-center">
                    I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions. Feel free to reach out!
                </p>
                <div className="flex justify-center">
                    <a
                        href="mailto:kipkemoifred2018@gmail.com"
                        className="bg-blue-500 hover:-translate-y-0.5 hover:shadow-[0,0,15px_rgba(59,130,246,0.4)] text-white font-medium py-3 px-6 rounded transition relative overflow-hidden "
                    >
                        Email Me
                    </a>
                    <div className="ml-4">
                        <p className="text-lg text-gray-400">
                            <strong>Phone:</strong> +254 713459399
                        </p>
                        <p className="text-lg text-gray-400">
                            <strong>Email:</strong> kipkemoifred2018@gmail.com
                        </p>
                    </div>
                </div>
            </div>
            </RevealOnScroll>
        </section>
    )
}   