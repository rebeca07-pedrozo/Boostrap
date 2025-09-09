import React from 'react';
import './App.css';
import NavBar from './components/NavBar';
import CardCurso from './components/CardCurso';

function App() {
  const cursos = [
    { id: 1, titulo: "React Básico", duracion: "4 semanas", nivel: "Intermedio" },
    { id: 2, titulo: "CSS Avanzado", duracion: "3 semanas", nivel: "Básico" }
  ];

  return (
    <>
      <header>
        <h1>Plataforma Educativa</h1>
        <NavBar />
      </header>

      <main>
        <section>
          <h2>Cursos Destacados</h2>
          <div className="cursos-grid">
            {cursos.map(curso => (
              <CardCurso
                key={curso.id}
                titulo={curso.titulo}
                duracion={curso.duracion}
                nivel={curso.nivel}
              />
            ))}
          </div>
        </section>
      </main>

      <footer>
        <p>© 2025 Rebeca PC - Programacion web</p>
      </footer>
    </>
  );
}

export default App;
