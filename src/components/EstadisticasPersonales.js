import React, { useContext } from 'react';
import { GameContext } from '../context/GameContext';
import './EstadisticasPersonales.css';

const Barras = ({ titulo, datos, total }) => (
  <section className="barras">
    <h2>{titulo}</h2>
    {total > 0 ? (
      datos.map(([nombre, cantidad]) => (
        <div key={nombre} className="barra">
          <span>{nombre}</span>
          <strong>{cantidad}</strong>
          <div className="barra-pista">
            <div style={{ width: `${(cantidad / total) * 100}%` }} />
          </div>
        </div>
      ))
    ) : (
      <p className="sin-datos">No hay datos disponibles</p>
    )}
  </section>
);

const EstadisticasPersonales = () => {
  const { games, reviews } = useContext(GameContext);

  // Calcular estadísticas
  const totalJuegos = games.length;
  const juegosCompletados = games.filter(g => g.completado).length;
  const juegosPorCompletar = totalJuegos - juegosCompletados;
  const porcentajeCompletados = totalJuegos > 0 
    ? Math.round((juegosCompletados / totalJuegos) * 100) 
    : 0;

  // Horas totales jugadas
  const horasTotales = reviews.reduce((sum, review) => sum + (review.horasJugadas || 0), 0);

  // Géneros más jugados
  const generosCount = {};
  games.forEach(game => {
    generosCount[game.genero] = (generosCount[game.genero] || 0) + 1;
  });
  const generosOrdenados = Object.entries(generosCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  // Plataformas más usadas
  const plataformasCount = {};
  games.forEach(game => {
    plataformasCount[game.plataforma] = (plataformasCount[game.plataforma] || 0) + 1;
  });
  const plataformasOrdenadas = Object.entries(plataformasCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  // Puntuación promedio
  const puntuacionPromedio = reviews.length > 0
    ? (reviews.reduce((sum, review) => sum + (review.puntuacion || 0), 0) / reviews.length).toFixed(1)
    : 0;

  // Reseñas por dificultad
  const dificultadesCount = {
    'Fácil': reviews.filter(r => r.dificultad === 'Fácil').length,
    'Normal': reviews.filter(r => r.dificultad === 'Normal').length,
    'Difícil': reviews.filter(r => r.dificultad === 'Difícil').length
  };

  // Juegos recomendados
  const juegosRecomendados = reviews.filter(r => r.recomendaria).length;

  const dificultades = Object.entries(dificultadesCount);
  const recomendaciones = [
    ['Recomendados', juegosRecomendados],
    ['No recomendados', reviews.length - juegosRecomendados]
  ];

  return (
    <div className="estadisticas-container">
      <div className="page-head">
        <h1>Mis estadísticas</h1>
      </div>

      <section className="resumen">
        <div className="progreso">
          <p className="progreso-valor">{porcentajeCompletados}%</p>
          <p>
            de tu biblioteca completada: {juegosCompletados} de {totalJuegos} juegos,
            {' '}{juegosPorCompletar} por completar
          </p>
          <div className="progreso-tramos" aria-hidden="true">
            {games.map((game, i) => (
              <span key={game._id} className={i < juegosCompletados ? 'lleno' : ''} />
            ))}
          </div>
        </div>
        <dl className="cifras">
          <div>
            <dt>Horas jugadas</dt>
            <dd>{horasTotales.toLocaleString('es-ES')}</dd>
          </div>
          <div>
            <dt>Puntuación promedio</dt>
            <dd>{String(puntuacionPromedio).replace('.', ',')}<small>/5</small></dd>
          </div>
          <div>
            <dt>Reseñas escritas</dt>
            <dd>{reviews.length}</dd>
          </div>
        </dl>
      </section>

      <div className="charts-grid">
        <Barras titulo="Géneros más jugados" datos={generosOrdenados} total={totalJuegos} />
        <Barras titulo="Plataformas más usadas" datos={plataformasOrdenadas} total={totalJuegos} />
        <Barras titulo="Reseñas por dificultad" datos={dificultades} total={reviews.length} />
        <Barras titulo="Recomendaciones" datos={recomendaciones} total={reviews.length} />
      </div>
    </div>
  );
};

export default EstadisticasPersonales;
