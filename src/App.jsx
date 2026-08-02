import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import './index.css'
import { LoadingScreen } from './components/LoadingScreen'
import { NavBar } from './components/NavBar'
import { MobileMenu } from './components/MobileMenu'
import { Home } from './components/section/Home'
import { About } from './components/section/About'
import { Projects } from './components/section/Projects'
import { Contact } from './components/section/Contact'

function App() {

  const [isLoaded, setIsLoaded] = useState(false)
  const [menuOpen, setIsMenuOpen] = useState(false)

  return (
    <>
     {!isLoaded && <LoadingScreen onComplete={() => setIsLoaded(true)}/>}{" "}
      <div className={`min-h-screen transition-opacity duration-700 ${isLoaded ? 'opacity-100' : 'opacity-0'} bg-black text-gray-100`}>
          <NavBar menuOpen={menuOpen} setMenuOpen={setIsMenuOpen} />
          <MobileMenu menuOpen={menuOpen} setMenuOpen={setIsMenuOpen} />
          <Home />
          <About />
          <Projects />
          <Contact />
      </div>
    </>   
  )
}

export default App
