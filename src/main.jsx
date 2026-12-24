// The starting point: puts <Home /> inside <div id="root"> in index.html
import { createRoot } from 'react-dom/client'
import Home from './pages/Home.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(<Home />)
