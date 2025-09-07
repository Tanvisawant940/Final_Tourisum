// src/components/FestivalCarousel.jsx
import React from 'react';
import { Carousel, Container, Row, Col } from 'react-bootstrap';
// import festivals from '../config/festivals';
import './FestivalCarousel.css';

const FestivalCarousel = () => {
  // src/config/festivals.js

const festivals = [
  {
    name: 'Sarhul Festival',
    date: '12 March to 15 March 2025',
    description:
      'Sarhul is one of the major tribal festivals celebrated in Jharkhand, especially by the Oraon tribe. It marks the beginning of the new year and the worship of the Sal tree.',
    image: '/src/assets/images/bg_festa.jpg',
  },
  {
    name: 'Karam Festival',
    date: '22 August to 24 August 2025',
    description:
      'Karam is a harvest festival celebrated by tribal communities. It involves worshipping the Karam tree and includes songs, dance, and rituals for good harvest and prosperity.',
    image: '/src/assets/images/v5.jpg',
  },
  {
    name: 'Tusu Festival',
    date: '13 January to 15 January 2025',
    description:
      'Tusu Parab is a tribal harvest festival celebrated mainly by the Kurmi and other tribal communities. It involves folk songs and decorative Tusu idols carried in processions.',
    image: '/src/assets/images/v4.jpg',
  },
  {
    name: 'Hal Punhya',
    date: '15 March 2025',
    description:
      'Hal Punhya is celebrated to mark the beginning of the ploughing season. Farmers offer rituals for a good agricultural season and take their ploughs to the fields.',
    image: '/src/assets/images/jan.jpg',
  },
  {
    name: 'Bhagta Parab',
    date: '5 April to 6 April 2025',
    description:
      'Bhagta Parab is a unique tribal festival involving daring acrobatic performances. Young men leap and dive in rhythm with drums, symbolizing devotion and physical endurance.',
    image: '/src/assets/images/bagaht.jpg',
  },
];



  return (
    <div className="festival-section">
      <Container>
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="section-title">Fairs & Festivals - The Life of Jharkhand</h2>
          <button className="btn btn-outline-light btn-sm view-all-btn">View All</button>
        </div>

        <Carousel fade indicators={false} className='border-container'>
          {festivals.map((festival, idx) => (
            <Carousel.Item key={idx}>
              <Row className="festival-card shadow-lg rounded">
                <Col md={6} className="festival-text p-4">
                  <h6 className="text-uppercase text-muted">Festival</h6>
                  <h3 className="festival-name">{festival.name}</h3>
                  <p className="text-muted mb-2">{festival.date}</p>
                  <p>{festival.description}</p>
                </Col>
                <Col md={6} className="festival-image-container">
                  <img
                    src={festival.image}
                    alt={festival.name}
                    className="festival-image"
                  />
                </Col>
              </Row>
            </Carousel.Item>
          ))}
        </Carousel>
      </Container>
    </div>
  );
};

export default FestivalCarousel;
