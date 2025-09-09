function CardCurso({ titulo, duracion, nivel }) {
  return (
    <article className="curso-card">
      <h3>{titulo}</h3>
      <p>Duración: {duracion}</p>
      <p>Nivel: {nivel}</p>
      <button onClick={() => alert(`Te inscribiste en: ${titulo}`)}>
        Inscribirme
      </button>
    </article>
  );
}

export default CardCurso;
