import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import './index.css'
import { LoadingScreen } from './components/LoadingScreen'

function App() {
  const [isLoaded, setIsLoaded] = useState(false)
  return (
    <>
     {!isLoaded && <LoadingScreen onComplete={() => setIsLoaded(true)}/>}
    </>   
  )
}

export default App
