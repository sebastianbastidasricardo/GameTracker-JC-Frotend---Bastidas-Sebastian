import React, { useContext, useState, useEffect } from 'react';
import { GameContext } from '../context/GameContext';
import './TarjetaJuego.css';

const TarjetaJuego = ({ game, onEdit }) => {
  const { updateGame, deleteGame } = useContext(GameContext);
  const [imageError, setImageError] = useState(false);

  // Reintentar la carga si cambia la portada
  useEffect(() => setImageError(false), [game.imagenPortada]);

  const handleToggleCompletado = async () => {
    try {
      await updateGame(game._id, { ...game, completado: !game.completado });
    } catch (error) {
      console.error('Error al actualizar:', error);
    }
  };

  const handleDelete = async () => {
    if (window.confirm(`¿Estás seguro de eliminar "${game.titulo}"?`)) {
      try {
        await deleteGame(game._id);
      } catch (error) {
        console.error('Error al eliminar:', error);
      }
    }
  };

  return (
    <article className="tarjeta-juego">
      <div className="tarjeta-imagen">
        {game.imagenPortada && !imageError ? (
          <img
            src={game.imagenPortada}
            alt={`Portada de ${game.titulo}`}
            loading="lazy"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="sin-portada">{game.titulo}</div>
        )}
        {game.completado && <span className="badge-completado">Completado</span>}
      </div>

      <div className="tarjeta-contenido">
        <h3>{game.titulo}</h3>
        <p className="tarjeta-info">
          {game.genero} · {game.plataforma} · {game.añoLanzamiento}
        </p>
        <p className="tarjeta-info">{game.desarrollador}</p>
        {game.descripcion && <p className="tarjeta-descripcion">{game.descripcion}</p>}

        <div className="tarjeta-acciones">
          <button
            className={`btn-toggle ${game.completado ? 'completado' : ''}`}
            onClick={handleToggleCompletado}
            aria-pressed={game.completado}
          >
            {game.completado ? 'Completado' : 'Marcar completado'}
          </button>
          <button onClick={() => onEdit(game)} aria-label={`Editar ${game.titulo}`}>Editar</button>
          <button className="btn-delete" onClick={handleDelete} aria-label={`Eliminar ${game.titulo}`}>
            Eliminar
          </button>
        </div>
      </div>
    </article>
  );
};

export default TarjetaJuego;
