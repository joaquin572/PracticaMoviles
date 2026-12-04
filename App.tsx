import React from 'react';
import './App.css';

function App() {

  const oferta = () => {
    alert("Nuestra institución ofrece una excelente formación académica.");
  };

  const horarios = () => {
    alert("Nuestros horarios son de lunes a viernes.");
  };

  const contacto = () => {
    alert("Puedes comunicarte con nuestra institución para más información.");
  };

  return (
    <div className="contenedor">
      <h1>Mi Institución Educativa</h1>

      <p>¡Bienvenidos a nuestra institución educativa!</p>

      <h3>Conoce más sobre nosotros:</h3>

      <button onClick={oferta}>Oferta académica</button>

      <button onClick={horarios}>Horarios</button>

      <button onClick={contacto}>Contacto</button>
    </div>
  );
}

export default App;