// src/pages/Pictures.jsx
import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import './Pictures.css';

const pictureData = [
  {
    title: 'Ranchi',
    image: '/src/assets/images/p1.jpg', // Add correct path to your image
  },
  {
    title: 'Jamshedpur',
    image: '/src/assets/images/p2.jpg',
  },
  {
    title: 'Deoghar',
    image: '/src/assets/images/p3.jpg',
  },
  {
    title: 'Hazaribagh',
    image: '/src/assets/images/p4.jpg',
  },
  {
    title: 'Netarhat',
    image: '/src/assets/images/p5.jpg', // Add correct path to your image
  },
  {
    title: 'Betla Park',
    image: '/src/assets/images/pictures1.jpg',
  },
  {
    title: 'Rajrappa',
    image: '/src/assets/images/p7.jpg',
  },
  {
    title: 'Palamau',
    image: '/src/assets/images/p6.jpg',
  },
  
];

const Pictures = () => {
  return (
    <>
        <div className='picture_header'>
            {<img src='/src/assets/images/pictures_header.jpg' width="100%" height="4
            00px" ></img> }
            <h1 className="text-end page-title">Picture Gallery</h1>
        </div>
        <div className="pictures-page">
        <Container>
            <Row className="g-4">
            {pictureData.map((picture, index) => (
                <Col key={index} sm={12} md={6} lg={3}>
                <Card className="picture-card">
                    <Card.Img variant="top" src={picture.image} alt={picture.title} />
                    <Card.Body className="text-center">
                    <Card.Title>{picture.title}</Card.Title>
                    </Card.Body>
                </Card>
                </Col>
            ))}
            </Row>
        </Container>
        </div>
    </>
  );
};

export default Pictures;
