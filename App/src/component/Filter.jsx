// Filter.js
import React, { useState } from 'react';
import { Form, Row, Col, InputGroup } from 'react-bootstrap';

const Filter = ({ onFilter }) => {
  const [title, setTitle] = useState('');
  const [rate, setRate] = useState('');

  // Inline styling
  const containerStyle = {
    backgroundColor: '#ffffff',
    padding: '25px',
    borderRadius: '15px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    marginBottom: '30px',
    border: '2px solid #e9ecef'
  };

  const titleStyle = {
    color: '#2c3e50',
    marginBottom: '20px',
    textAlign: 'center',
    fontWeight: 'bold'
  };

  const inputStyle = {
    borderRadius: '10px',
    border: '2px solid #ced4da',
    padding: '12px',
    transition: 'border-color 0.3s ease',
    ':focus': {
      borderColor: '#007bff',
      boxShadow: '0 0 0 0.2rem rgba(0,123,255,0.25)'
    }
  };

  const labelStyle = {
    fontWeight: '600',
    color: '#495057',
    marginBottom: '8px'
  };

  const starContainerStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
    marginTop: '10px'
  };

  const starStyle = {
    fontSize: '1.8rem',
    cursor: 'pointer',
    color: '#ddd',
    transition: 'color 0.2s ease'
  };

  const handleTitleChange = (e) => {
    const value = e.target.value;
    setTitle(value);
    onFilter({ title: value, rate });
  };

  const handleRateChange = (e) => {
    const value = e.target.value;
    setRate(value);
    onFilter({ title, rate: value });
  };

  const handleStarClick = (rating) => {
    setRate(rating.toString());
    onFilter({ title, rate: rating.toString() });
  };

  return (
    <div style={containerStyle}>
      <h3 style={titleStyle}>🎬 Filter Movies</h3>
      
      <Row>
        <Col md={6}>
          <Form.Group controlId="filterTitle">
            <Form.Label style={labelStyle}>🔍 Search by Title:</Form.Label>
            <InputGroup>
              <Form.Control
                type="text"
                placeholder="Type movie title..."
                value={title}
                onChange={handleTitleChange}
                style={inputStyle}
              />
              <InputGroup.Text style={{ 
                backgroundColor: '#007bff', 
                color: 'white',
                borderTopRightRadius: '10px',
                borderBottomRightRadius: '10px'
              }}>
                🔍
              </InputGroup.Text>
            </InputGroup>
          </Form.Group>
        </Col>
        
        <Col md={6}>
          <Form.Group controlId="filterRate">
            <Form.Label style={labelStyle}>⭐ Filter by Rating:</Form.Label>
            <Form.Control
              type="range"
              min="0"
              max="10"
              step="0.5"
              value={rate}
              onChange={handleRateChange}
              style={{ ...inputStyle, padding: '10px 0' }}
            />
            
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '10px' }}>
              <div>
                <span style={{ 
                  fontSize: '1.2rem', 
                  fontWeight: 'bold',
                  color: rate ? '#ffc107' : '#6c757d'
                }}>
                  Rating: {rate || 'All'}
                </span>
              </div>
              <div style={starContainerStyle}>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((star) => (
                  <span
                    key={star}
                    style={{
                      ...starStyle,
                      color: star <= (rate || 0) ? '#ffc107' : '#ddd',
                      fontSize: star % 2 === 0 ? '1.6rem' : '1.8rem'
                    }}
                    onClick={() => handleStarClick(star)}
                    title={`${star}/10`}
                  >
                    ★
                  </span>
                ))}
              </div>
            </div>
          </Form.Group>
        </Col>
      </Row>
      
      <div style={{ 
        marginTop: '20px',
        padding: '15px',
        backgroundColor: '#f8f9fa',
        borderRadius: '10px',
        fontSize: '0.9rem',
        color: '#6c757d'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>🔤 Title filter: {title ? `"${title}"` : 'None'}</span>
          <span>⭐ Rating filter: {rate ? `≥ ${rate}/10` : 'None'}</span>
        </div>
      </div>
    </div>
  );
};

export default Filter;