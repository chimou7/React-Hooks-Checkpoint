// AddMovie.js
import React, { useState } from 'react';
import { Form, Button, Modal, Alert } from 'react-bootstrap';

const AddMovie = ({ onAddMovie }) => {
  const [show, setShow] = useState(false);
  const [movie, setMovie] = useState({
    title: '',
    description: '',
    posterURL: '',
    rating: 5
  });
  const [errors, setErrors] = useState({});

  // Inline styling
  const modalStyle = {
    borderRadius: '15px',
    overflow: 'hidden'
  };

  const headerStyle = {
    backgroundColor: '#007bff',
    color: 'white',
    borderBottom: 'none',
    padding: '20px'
  };

  const bodyStyle = {
    padding: '30px',
    backgroundColor: '#f8f9fa'
  };

  const inputStyle = {
    borderRadius: '10px',
    border: '2px solid #ced4da',
    padding: '12px',
    marginBottom: '5px',
    transition: 'border-color 0.3s ease'
  };

  const errorStyle = {
    color: '#dc3545',
    fontSize: '0.85rem',
    marginTop: '5px'
  };

  const ratingContainerStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    marginTop: '10px'
  };

  const starStyle = {
    fontSize: '1.8rem',
    cursor: 'pointer',
    color: '#ddd',
    transition: 'color 0.2s ease'
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!movie.title.trim()) {
      newErrors.title = 'Title is required';
    }
    
    if (!movie.description.trim()) {
      newErrors.description = 'Description is required';
    }
    
    if (!movie.posterURL.trim()) {
      newErrors.posterURL = 'Poster URL is required';
    } else if (!movie.posterURL.startsWith('http')) {
      newErrors.posterURL = 'Please enter a valid URL';
    }
    
    if (movie.rating < 0 || movie.rating > 10) {
      newErrors.rating = 'Rating must be between 0 and 10';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setMovie(prev => ({
      ...prev,
      [name]: name === 'rating' ? parseFloat(value) : value
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleStarClick = (rating) => {
    setMovie(prev => ({ ...prev, rating }));
    if (errors.rating) {
      setErrors(prev => ({ ...prev, rating: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      const newMovie = {
        ...movie,
        id: Date.now(), // Simple unique ID
        rating: parseFloat(movie.rating)
      };
      
      onAddMovie(newMovie);
      handleClose();
      alert(`🎬 "${movie.title}" has been added successfully!`);
    }
  };

  const handleClose = () => {
    setShow(false);
    setMovie({
      title: '',
      description: '',
      posterURL: '',
      rating: 5
    });
    setErrors({});
  };

  const handleShow = () => setShow(true);

  return (
    <>
      <Button 
        variant="success" 
        onClick={handleShow}
        style={{
          padding: '15px 30px',
          fontSize: '1.1rem',
          fontWeight: 'bold',
          borderRadius: '50px',
          boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
          marginBottom: '20px'
        }}
      >
        ＋ Add New Movie
      </Button>

      <Modal 
        show={show} 
        onHide={handleClose}
        centered
        backdrop="static"
        style={modalStyle}
      >
        <Modal.Header closeButton style={headerStyle}>
          <Modal.Title style={{ fontWeight: 'bold' }}>
            🎥 Add New Movie
          </Modal.Title>
        </Modal.Header>
        
        <Modal.Body style={bodyStyle}>
          <Form onSubmit={handleSubmit}>
            <Form.Group controlId="movieTitle" className="mb-3">
              <Form.Label style={{ fontWeight: '600' }}>Movie Title *</Form.Label>
              <Form.Control
                type="text"
                name="title"
                placeholder="Enter movie title"
                value={movie.title}
                onChange={handleInputChange}
                style={inputStyle}
                isInvalid={!!errors.title}
              />
              <Form.Control.Feedback type="invalid" style={errorStyle}>
                {errors.title}
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group controlId="movieDescription" className="mb-3">
              <Form.Label style={{ fontWeight: '600' }}>Description *</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="description"
                placeholder="Enter movie description"
                value={movie.description}
                onChange={handleInputChange}
                style={inputStyle}
                isInvalid={!!errors.description}
              />
              <Form.Control.Feedback type="invalid" style={errorStyle}>
                {errors.description}
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group controlId="moviePosterURL" className="mb-3">
              <Form.Label style={{ fontWeight: '600' }}>Poster URL *</Form.Label>
              <Form.Control
                type="url"
                name="posterURL"
                placeholder="https://example.com/poster.jpg"
                value={movie.posterURL}
                onChange={handleInputChange}
                style={inputStyle}
                isInvalid={!!errors.posterURL}
              />
              <Form.Control.Feedback type="invalid" style={errorStyle}>
                {errors.posterURL}
              </Form.Control.Feedback>
              {movie.posterURL && !errors.posterURL && (
                <div style={{ marginTop: '10px' }}>
                  <small style={{ color: '#6c757d' }}>Preview:</small>
                  <img 
                    src={movie.posterURL} 
                    alt="Poster preview" 
                    style={{
                      width: '100%',
                      maxHeight: '150px',
                      objectFit: 'contain',
                      marginTop: '5px',
                      borderRadius: '5px',
                      border: '1px solid #dee2e6'
                    }}
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/300x400?text=Invalid+URL';
                    }}
                  />
                </div>
              )}
            </Form.Group>

            <Form.Group controlId="movieRating" className="mb-4">
              <Form.Label style={{ fontWeight: '600' }}>Rating: {movie.rating}/10</Form.Label>
              <Form.Control
                type="range"
                min="0"
                max="10"
                step="0.5"
                name="rating"
                value={movie.rating}
                onChange={handleInputChange}
                style={{ ...inputStyle, padding: '10px 0' }}
              />
              
              <div style={ratingContainerStyle}>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((star) => (
                  <span
                    key={star}
                    style={{
                      ...starStyle,
                      color: star <= movie.rating ? '#ffc107' : '#ddd',
                      fontSize: star % 2 === 0 ? '1.5rem' : '1.7rem'
                    }}
                    onClick={() => handleStarClick(star)}
                    title={`Rate ${star}/10`}
                  >
                    ★
                  </span>
                ))}
              </div>
              
              {errors.rating && (
                <div style={errorStyle}>{errors.rating}</div>
              )}
            </Form.Group>

            <Alert variant="info" style={{ fontSize: '0.9rem' }}>
              <strong>💡 Tip:</strong> All fields marked with * are required.
            </Alert>
          </Form>
        </Modal.Body>
        
        <Modal.Footer style={{ borderTop: '1px solid #dee2e6', padding: '20px' }}>
          <Button variant="secondary" onClick={handleClose} style={{ padding: '10px 25px' }}>
            Cancel
          </Button>
          <Button 
            variant="primary" 
            onClick={handleSubmit}
            style={{ padding: '10px 30px', fontWeight: 'bold' }}
          >
            Add Movie
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default AddMovie;