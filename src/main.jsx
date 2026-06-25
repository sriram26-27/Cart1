import { StrictMode } from 'react'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import {Link} from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import Home from './Home.jsx'
import About from './About.jsx'
import { createRoot } from 'react-dom/client'
createRoot(document.getElementById('root')).render
(
<BrowserRouter>
<nav>
  <Link to="/">Home</Link>
  <Link to="/about">About</Link>
</nav>
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/about" element={<About />} />
  </Routes>
</BrowserRouter>



)
