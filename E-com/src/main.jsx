import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Home from './Home.jsx'
import About from './about.jsx'
import Products from './Products.jsx'
import products from './ProductsData.js'
createRoot(document.getElementById('root')).render(
    <App />
)