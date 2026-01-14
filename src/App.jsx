import { useState } from 'react'
import './App.css'

function App() {
  // Un estado simple para probar interactividad
  const [count, setCount] = useState(0)

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      {/* Modificación del texto y color usando estilo en línea */}
      <h1 style={{ color: 'tomato', fontSize: '3rem' }}>
        ¡Hola, he modificado mi primer componente!
      </h1>
      
      <p style={{ color: '#555' }}>
        Editando el código en tiempo real con Vite.
      </p>

      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          El contador es: {count}
        </button>
      </div>
    </div>
  )
}

export default App