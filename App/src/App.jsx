// App.js
import React, { useState, useEffect } from 'react';
import { Container, Alert } from 'react-bootstrap';

import Filter from './component/Filter';
import AddMovie from './component/AddMovie';
import 'bootstrap/dist/css/bootstrap.min.css';
import MovieList from './component/MovieList';

// Initial movies data
const initialMovies = [
  {
    id: 1,
    title: "Inception",
    description: "A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
    posterURL: "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_.jpg",
    rating: 8.8
  },
  {
    id: 2,
    title: "The Shawshank Redemption",
    description: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
    posterURL: "https://m.media-amazon.com/images/M/MV5BMDFkYTc0MGEtZmNhMC00ZDIzLWFmNTEtODM1ZmRlYWMwMWFmXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_.jpg",
    rating: 9.3
  },
  {
    id: 3,
    title: "The Dark Knight",
    description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
    posterURL: "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_.jpg",
    rating: 9.0
  },
  {
    id: 4,
    title: "Pulp Fiction",
    description: "The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in four tales of violence and redemption.",
    posterURL: "https://m.media-amazon.com/images/M/MV5BNGNhMDIzZTUtNTBlZi00MTRlLWFjM2ItYzViMjE3YzI5MjljXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_.jpg",
    rating: 8.9
  },
  {
    id: 5,
    title: "Parasite",
    description: "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.",
    posterURL: "https://m.media-amazon.com/images/M/MV5BYWZjMjk3ZTItODQ2ZC00NTY5LWE0ZDYtZTI3MjcwN2Q5NTVkXkEyXkFqcGdeQXVyODk4OTc3MTY@._V1_.jpg",
    rating: 8.6
  },
  {
    id: 6,
    title: "Spirited Away",
    description: "During her family's move to the suburbs, a sullen 10-year-old girl wanders into a world ruled by gods, witches, and spirits.",
    posterURL: "https://m.media-amazon.com/images/M/MV5BMjlmZmI5MDctNDE2YS00YWE0LWE5ZWItZDBhYWQ0NTcxNWRhXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_.jpg",
    rating: 8.6
  }
];

function App() {
  // State management
  const [movies, setMovies] = useState(initialMovies);
  const [filteredMovies, setFilteredMovies] = useState(initialMovies);
  const [filters, setFilters] = useState({ title: '', rate: '' });
  const [showAlert, setShowAlert] = useState(true);

  // Apply filters whenever filters state changes
  useEffect(() => {
    const filtered = movies.filter(movie => {
      const matchesTitle = movie.title.toLowerCase().includes(filters.title.toLowerCase());
      const matchesRating = !filters.rate || movie.rating >= parseFloat(filters.rate);
      return matchesTitle && matchesRating;
    });
    setFilteredMovies(filtered);
  }, [movies, filters]);

  // Handler for filter changes
  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  // Handler for adding new movie
  const handleAddMovie = (newMovie) => {
    setMovies(prevMovies => [...prevMovies, newMovie]);
    setShowAlert(true);
  };

  // Handler for deleting movie
  const handleDeleteMovie = (movieId) => {
    if (window.confirm('Are you sure you want to delete this movie?')) {
      setMovies(prevMovies => prevMovies.filter(movie => movie.id !== movieId));
    }
  };

  // Inline styling
  const appStyle = {
    backgroundColor: '#f5f7fa',
    minHeight: '100vh',
    paddingBottom: '50px'
  };

  const headerStyle = {
    textAlign: 'center',
    padding: '30px 0 20px',
    color: '#2c3e50',
    backgroundColor: 'white',
    marginBottom: '30px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
  };

  const titleStyle = {
    fontSize: '3rem',
    fontWeight: 'bold',
    marginBottom: '10px',
    background: 'linear-gradient(45deg, #12375eff, #6610f2)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent'
  };

  const subtitleStyle = {
    color: '#6c757d',
    fontSize: '1.2rem'
  };

  const alertStyle = {
    marginBottom: '30px',
    borderRadius: '10px',
    border: 'none',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
  };

  const statsStyle = {
    display: 'flex',
    justifyContent: 'space-around',
    backgroundColor: 'white',
    padding: '15px',
    borderRadius: '10px',
    marginBottom: '30px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
  };

  const statItemStyle = {
    textAlign: 'center'
  };

  const statValueStyle = {
    fontSize: '1.8rem',
    fontWeight: 'bold',
    color: '#007bff'
  };

  const statLabelStyle = {
    fontSize: '1rem',
    color: '#6c757d'
  };

  return (
    <div className="App" style={appStyle}>
      {/* Header */}
      <header style={headerStyle}>
        <h1 style={titleStyle}>🎬 Movie Collection</h1>
        <p style={subtitleStyle}>
          Browse, filter, and manage your favorite movies and TV shows
        </p>
      </header>

      <Container>
        {/* Stats */}
        <div style={statsStyle}>
          <div style={statItemStyle}>
            <div style={statValueStyle}>{movies.length}</div>
            <div style={statLabelStyle}>Total Movies</div>
          </div>
          <div style={statItemStyle}>
            <div style={statValueStyle}>
              {(movies.reduce((sum, movie) => sum + movie.rating, 0) / movies.length).toFixed(1)}
            </div>
            <div style={statLabelStyle}>Average Rating</div>
          </div>
          <div style={statItemStyle}>
            <div style={statValueStyle}>{filteredMovies.length}</div>
            <div style={statLabelStyle}>Filtered Movies</div>
          </div>
        </div>

        {/* Alert */}
        {showAlert && (
          <Alert 
            variant="info" 
            onClose={() => setShowAlert(false)} 
            dismissible
            style={alertStyle}
          >
            <Alert.Heading>✨ Welcome to Movie Collection!</Alert.Heading>
            <p>
              You can filter movies by title and rating, add new movies, or delete existing ones. 
              Try using the filter controls below!
            </p>
          </Alert>
        )}

        {/* Add Movie Button */}
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <AddMovie onAddMovie={handleAddMovie} />
        </div>

        {/* Filter Component */}
        <Filter onFilter={handleFilterChange} />

        {/* Movie List */}
        <MovieList
          movies={filteredMovies} 
          onDeleteMovie={handleDeleteMovie}
        />

        {/* Footer */}
        <footer style={{
          textAlign: 'center',
          marginTop: '50px',
          padding: '20px',
          color: '#6c757d',
          borderTop: '1px solid #dee2e6'
        }}>
          <p>Movie Collection App </p>
          <p style={{ fontSize: '0.9rem' }}>
            {movies.length} movies in collection • 
            Last updated: {new Date().toLocaleDateString()}
          </p>
        </footer>
      </Container>
    </div>
  );
}

export default App;