// MovieList.js
import React from 'react';
import MovieCard from './MovieCard';
import { Row, Container, Alert } from 'react-bootstrap';

const MovieList = ({ movies, onDeleteMovie }) => {
  // Inline styling
  const containerStyle = {
    padding: '20px 0',
    minHeight: '500px'
  };

  const rowStyle = {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center'
  };

  const emptyStateStyle = {
    textAlign: 'center',
    padding: '50px',
    backgroundColor: '#f8f9fa',
    borderRadius: '15px',
    margin: '30px 0'
  };

  const emptyIconStyle = {
    fontSize: '4rem',
    color: '#6c757d',
    marginBottom: '20px'
  };

  if (movies.length === 0) {
    return (
      <Container style={containerStyle}>
        <Alert variant="info" style={emptyStateStyle}>
          <div style={emptyIconStyle}>🎬</div>
          <h3 style={{ color: '#495057' }}>No Movies Found</h3>
          <p style={{ color: '#6c757d', fontSize: '1.1rem' }}>
            Try adjusting your filters or add some new movies!
          </p>
        </Alert>
      </Container>
    );
  }

  return (
    <Container style={containerStyle}>
      <Row style={rowStyle}>
        {movies.map(movie => (
          <MovieCard 
            key={movie.id} 
            movie={movie} 
            onDelete={onDeleteMovie}
          />
        ))}
      </Row>
      
      <div style={{
        textAlign: 'center',
        marginTop: '30px',
        padding: '15px',
        backgroundColor: '#f8f9fa',
        borderRadius: '10px',
        color: '#6c757d'
      }}>
        Showing {movies.length} movie{movies.length !== 1 ? 's' : ''}
      </div>
    </Container>
  );
};

export default MovieList;