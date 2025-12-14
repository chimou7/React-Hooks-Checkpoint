// MovieCard.js
import React from 'react';
import { Card, Button, Badge } from 'react-bootstrap';

const MovieCard = ({ movie, onDelete }) => {
  const { title, description, posterURL, rating } = movie;

  // Inline styling
  const cardStyle = {
    width: '18rem',
    height: '100%',
    margin: '15px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    borderRadius: '15px',
    overflow: 'hidden',
    backgroundColor: '#f8f9fa'
  };

  const cardHoverStyle = {
    transform: 'translateY(-10px)',
    boxShadow: '0 12px 20px rgba(0,0,0,0.2)'
  };

  const imageStyle = {
    height: '300px',
    objectFit: 'cover',
    borderBottom: '3px solid #007bff'
  };

  const titleStyle = {
    fontSize: '1.4rem',
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: '10px'
  };

  const descriptionStyle = {
    color: '#34495e',
    fontSize: '0.95rem',
    lineHeight: '1.5',
    maxHeight: '120px',
    overflow: 'hidden',
    textOverflow: 'ellipsis'
  };

  const ratingBadgeStyle = {
    fontSize: '1.1rem',
    padding: '8px 15px',
    backgroundColor: '#ffc107',
    color: '#212529',
    fontWeight: 'bold'
  };

  const deleteButtonStyle = {
    position: 'absolute',
    top: '10px',
    right: '10px',
    width: '35px',
    height: '35px',
    borderRadius: '50%',
    padding: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold',
    fontSize: '1.2rem'
  };

  return (
    <Card 
      style={cardStyle} 
      className="movie-card"
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = cardHoverStyle.transform;
        e.currentTarget.style.boxShadow = cardHoverStyle.boxShadow;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'none';
        e.currentTarget.style.boxShadow = cardStyle.boxShadow;
      }}
    >
      {onDelete && (
        <Button 
          variant="danger" 
          style={deleteButtonStyle}
          onClick={() => onDelete(movie.id)}
          title="Delete Movie"
        >
          ×
        </Button>
      )}
      
      <Card.Img 
        variant="top" 
        src={posterURL} 
        alt={title}
        style={imageStyle}
      />
      
      <Card.Body style={{ padding: '20px' }}>
        <Card.Title style={titleStyle}>
          {title}
        </Card.Title>
        
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '15px' }}>
          <Badge pill style={ratingBadgeStyle}>
            ⭐ {rating}/10
          </Badge>
        </div>
        
        <Card.Text style={descriptionStyle}>
          {description}
        </Card.Text>
        
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between',
          marginTop: '20px',
          paddingTop: '15px',
          borderTop: '1px solid #dee2e6'
        }}>
          <Button 
            variant="outline-primary" 
            size="sm"
            onClick={() => alert(`More details about: ${title}`)}
          >
            Details
          </Button>
          <Button 
            variant="outline-success" 
            size="sm"
            onClick={() => alert(`Added ${title} to favorites!`)}
          >
            ♥ Favorite
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
};

MovieCard.defaultProps = {
  movie: {
    title: "Unknown Movie",
    description: "No description available",
    posterURL: "https://via.placeholder.com/300x400?text=No+Image",
    rating: 0
  }
};

export default MovieCard;