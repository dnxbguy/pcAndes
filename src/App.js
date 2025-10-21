import React from 'react';
import logo from './logo.svg';
import './App.css';
import NavbarPrincipal from './components/Navbar';
import BasicExample from './components/Informacion'; // ajusta ruta
import BannerPagina from './components/Banner'; // ajusta ruta





//eso al fin y al cabo es lo q se muestra en la pagina del localhost en orden


function App() {
  return (
    <div className="App">
      <div className='container'>
        <NavbarPrincipal />
        <BannerPagina />
        <BasicExample />
      </div>
    </div>
  );
}

export default App;

