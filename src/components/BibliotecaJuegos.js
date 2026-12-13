import React, { useState, useContext } from 'react';
import { GameContext } from '../context/GameContext';
import TarjetaJuego from './TarjetaJuego';
import FormularioJuego from './FormularioJuego';
import './BibliotecaJuegos.css';

const BibliotecaJuegos = () => {
  const { games, loading, error } = useContext(GameContext);
  const [showForm, setShowForm] = useState(false);
  const [editingGame, setEditingGame] = useState(null);
  const [filters, setFilters] = useState({
    search: '',
    genero: '',
    plataforma: '',
    completado: ''
  });

  // Filtrar juegos
  const filteredGames = games.filter(game => {
    const matchSearch = game.titulo.toLowerCase().includes(filters.search.toLowerCase()) ||
                       game.desarrollador.toLowerCase().includes(filters.search.toLowerCase());
    const matchGenero = !filters.genero || game.genero === filters.genero;
    const matchPlataforma = !filters.plataforma || game.plataforma === filters.plataforma;
    const matchCompletado = filters.completado === '' || 
                           (filters.completado === 'true' && game.completado) ||
                           (filters.completado === 'false' && !game.completado);
    
    return matchSearch && matchGenero && matchPlataforma && matchCompletado;
  });

  // Obtener valores únicos para filtros
  const generos = [...new Set(games.map(g => g.genero))].sort();
  const plataformas = [...new Set(games.map(g => g.plataforma))].sort();

  const completados = games.filter(g => g.completado).length;
  const destacado = games.find(g => g.imagenPortada);

  const handleEdit = (game) => {
    setEditingGame(game);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingGame(null);
  };

  if (loading) {
    return <div className="loading">Cargando juegos...</div>;
  }

  return (
    <div className="biblioteca-container">
      {destacado && (
        <section className="destacado">
          <img className="destacado-fondo" src={destacado.imagenPortada} alt="" aria-hidden="true" />
          <div className="destacado-texto">
            <p className="destacado-aviso">Último agregado</p>
            <h2>{destacado.titulo}</h2>
            {destacado.descripcion && <p>{destacado.descripcion}</p>}
            <p className="destacado-datos">
              {destacado.desarrollador} · {destacado.plataforma} · {destacado.añoLanzamiento}
            </p>
            <button className="btn-ghost" onClick={() => handleEdit(destacado)}>Ver ficha</button>
          </div>
          <img className="destacado-portada" src={destacado.imagenPortada} alt={`Portada de ${destacado.titulo}`} />
        </section>
      )}

      <div className="page-head">
        <div>
          <h1>Mi biblioteca</h1>
          <p>
            {games.length} juegos, {completados} completados
            {filteredGames.length !== games.length && `. Mostrando ${filteredGames.length}`}
          </p>
        </div>
        <button 
          className="btn-primary"
          onClick={() => setShowForm(true)}
        >
          Agregar juego
        </button>
      </div>

      {error && <div className="alert" role="alert">{error}</div>}

      {/* Filtros */}
      <div className="filtros-container">
        <input
          type="search"
          aria-label="Buscar juegos"
          placeholder="Buscar por título o desarrollador..."
          className="search-input"
          value={filters.search}
          onChange={(e) => setFilters({...filters, search: e.target.value})}
        />
        
        <select
          aria-label="Filtrar por género"
          className="filter-select"
          value={filters.genero}
          onChange={(e) => setFilters({...filters, genero: e.target.value})}
        >
          <option value="">Todos los géneros</option>
          {generos.map(genero => (
            <option key={genero} value={genero}>{genero}</option>
          ))}
        </select>

        <select
          aria-label="Filtrar por plataforma"
          className="filter-select"
          value={filters.plataforma}
          onChange={(e) => setFilters({...filters, plataforma: e.target.value})}
        >
          <option value="">Todas las plataformas</option>
          {plataformas.map(plataforma => (
            <option key={plataforma} value={plataforma}>{plataforma}</option>
          ))}
        </select>

        <select
          aria-label="Filtrar por estado"
          className="filter-select"
          value={filters.completado}
          onChange={(e) => setFilters({...filters, completado: e.target.value})}
        >
          <option value="">Todos</option>
          <option value="true">Completados</option>
          <option value="false">Por completar</option>
        </select>
      </div>

      {/* Grid de juegos */}
      {filteredGames.length === 0 ? (
        <div className="empty-state">
          <p>No se encontraron juegos</p>
          <p>{games.length ? 'Prueba con otros filtros' : 'Agrega tu primer juego para comenzar'}</p>
        </div>
      ) : (
        <div className="juegos-grid">
          {filteredGames.map(game => (
            <TarjetaJuego
              key={game._id}
              game={game}
              onEdit={handleEdit}
            />
          ))}
        </div>
      )}

      {/* Modal de formulario */}
      {showForm && (
        <div className="modal-overlay" onClick={handleCloseForm}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <FormularioJuego
              game={editingGame}
              onClose={handleCloseForm}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default BibliotecaJuegos;

