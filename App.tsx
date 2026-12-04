import React from 'react';
import './App.css';

function App() {

  const clases = () => {
    alert("📚 Aquí puedes consultar tus clases y materias.");
  };

  const actividades = () => {
    alert("🎯 Aquí puedes organizar tus actividades personales.");
  };

  const recordatorios = () => {
    alert("⏰ ¡No olvides cumplir con tus tareas y responsabilidades!");
  };

  return (
    <div className="contenedor">
      <h1>📅 Mi agenda</h1>

      <h2>Mi nombre: Tu nombre</h2>

      <p>¡Bienvenido a mi agenda personal!</p>

      <h3>Selecciona una opción:</h3>

      <button onClick={clases}>📚 Clases</button>

      <button onClick={actividades}>🎯 Actividades</button>

      <button onClick={recordatorios}>⏰ Recordatorios</button>
    </div>
  );
}

export default App;