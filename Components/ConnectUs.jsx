// src/components/ConnectUs.jsx
import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import './ConnectUs.css';

// Sample images (add more as needed)
const images = [
  {
    src: '/src/assets/images/yt1.jpg',
    alt: 'Facebook',
    title: 'Facebook',
    link: 'https://facebook.com',
  },
  {
    src: '/src/assets/images/insta.jpg',
    alt: 'Instagram',
    title: 'Instagram',
    link: 'https://instagram.com',
  },
  {
    src: '/src/assets/images/yt3.jpg',
    alt: 'Twitter',
    title: 'Twitter',
    link: 'https://twitter.com',
  },
  {
    src: '/src/assets/images/yt4.jpg', // Add correct path to your image
    alt: 'Youtube',
    title: 'Youtube',
    link: 'https://youtube.com',
  },
  
];

const ConnectUs = () => {
  const rows = [];

  // Group images into rows with a maximum of 3 images per row
  for (let i = 0; i < images.length; i += 3) {
    rows.push(images.slice(i, i + 3));
  }

  return (
    <div className="contact-us-section">
      <Container>
        <h2 className="text-center section-title">Connect With Us</h2>
        {rows.map((row, rowIndex) => (
          <Row key={rowIndex} className="mb-4">
            {row.map((image, index) => (
              <Col
                key={index}
                xs={12} // Full width on mobile for each image
                md={row.length === 1 ? 12 : row.length === 2 ? 6 : 4} // Handle the case of 1 or 2 images in the row
                className="mb-4"
              >
                <Card className="contact-card rounded">
                  <Card.Img variant="top" src={image.src} alt={image.alt} />
                  <Card.Body className="text-center">
                    <Card.Title>{image.title}</Card.Title>
                    <a href={image.link} target="_blank" rel="noopener noreferrer">
                      <button className="btn btn-primary">Visit</button>
                    </a>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        ))}
      </Container>
    </div>
  );
};

export default ConnectUs;
