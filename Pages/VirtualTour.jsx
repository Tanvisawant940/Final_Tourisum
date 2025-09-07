// src/pages/VirtualTour.jsx
import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import './VirtualTour.css';

const virtualTours = [
  {
    name: 'Patratu Valley',
    image: '/src/assets/images/t1.jpg',
    link: '/virtual-tour/dholavira',
  },
  {
    name: 'Dassam Falls',
    image: '/src/assets/images/t2.jpg',
    link: '/virtual-tour/indroda-park',
  },
  {
    name: 'Trikut Hills',
    image: '/src/assets/images/t3.jpg',
    link: '/virtual-tour/polo-vijaynagar',
  },
  {
    name: 'Jonha Falls',
    image: '/src/assets/images/t4.jpg',
    link: '/virtual-tour/jantar-mantar',
  },
   {
    name: 'Shikharji Temple',
    image: '/src/assets/images/t5.jpg',
    link: '/virtual-tour/polo-vijaynagar',
  },
  {
    name: 'Parasnath Hill ',
    image: '/src/assets/images/t6.jpg',
    link: '/virtual-tour/jantar-mantar',
  },
];

const VirtualTour = () => {
  return (
    <div className="virtual-tour-section">
      <Container>
        <h2 className="text-center section-title">Virtual Tours</h2>
        <Row>
          {virtualTours.map((tour, index) => (
            <Col key={index} xs={12} md={4} className="mb-4">
              <Card className="tour-card">
                <Card.Img variant="top" src={tour.image} alt={tour.name} />
                <Card.Body className="text-center">
                  <Card.Title>{tour.name}</Card.Title>
                  <Link to={tour.link}>
                    <button className="btn btn-primary">Explore</button>
                  </Link>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};

export default VirtualTour;
