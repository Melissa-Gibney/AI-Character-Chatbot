import './App.css'
import { BrowserRouter, Link, Route, Routes } from 'react-router'
import Home from './pages/Home'
import About from './pages/About'
import Moderation from './pages/Moderation'

function App() {

  return (
    <BrowserRouter>
        {/* Navigation */}
        <nav>
            <Link to="/">Home</Link> | {" "}
            <Link to="/moderation">Moderation</Link> | {" "}
            <Link to="/about">About</Link>
        </nav>

        {/* Routes */}
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/moderation" element={<Moderation />} />
        </Routes>
    </BrowserRouter>
  )
}

export default App
