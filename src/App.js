import './App.css';
import "bootstrap/dist/js/bootstrap.bundle.min";
import { Routes, Route } from "react-router-dom";

import Home from './components/Home';
import Contact from './components/Contact';
import Ecommerce from './components/Ecommerce';

function App() {
  return (
    <Routes>
    
      <Route path="/" element={<Home />} />
    
      <Route path="/contact" element={<Contact />} />
  
      <Route path="/ecommerce" element={<Ecommerce />} />
    </Routes>
  );
}

export default App;
