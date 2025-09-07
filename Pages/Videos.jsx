import React from 'react'
import { Container, Row, Col, Card } from 'react-bootstrap';
import './Videos.css';
import { useNavigate } from 'react-router-dom';

function Videos() {
    const navigate = useNavigate();
    const pictureData = [
  {
    title: 'Sarhual Festival',
    image: '/src/assets/images/v1.jpg', 
    youtube_link:"https://youtu.be/fv_MEjddQ-s?si=-b9ciDHnATfEdrcq"
  },
  {
    title: 'Chaibasa',
    image: '/src/assets/images/v2.jpg',
    youtube_link:"https://youtu.be/NEZjRn1GwJI?si=BNdAB2Xwq14PFUoG"
  },
  {
    title: 'Jani Shikar Utsav',
    image: '/src/assets/images/v3.jpg',
    youtube_link:"https://youtu.be/3QlR-Ll_oVg?si=mfF9ltWBcK1Bpcof"
  },
  {
    title: 'Maghi Purnima',
    image: '/src/assets/images/v4.jpg',
    youtube_link:"https://www.youtube.com/live/1jt1Bwmg6SM?si=rrdWxm5afA_0NbrS"
  },
  {
    title: 'Hal Punhya',
    image: '/src/assets/images/v5.jpg', // Add correct path to your image
    youtube_link:"https://youtube.com/shorts/6KLhr44-U7g?si=OFcHBdnSsjlT1bQZ"
  },
  {
    title: 'Netarhat',
    image: '/src/assets/images/v6.jpg',
    youtube_link:"https://youtube.com/shorts/N0jy5lhURFU?si=6-oLnrZ6z4KW35VK"
  },
  {
    title: 'Lohardaga',
    image: '/src/assets/images/v7.jpg',
    youtube_link:"https://youtu.be/pu_mfwefEME?si=ZLodie4UrixIvwDJ"
  },
  {
    title: 'Chotanagpur Plateau',
    image: '/src/assets/images/v8.jpg',
    youtube_link:"https://youtu.be/5FAGLyM_J-g?si=KqMjORJ7wXNotqhM"
  },
  {
    title: 'Betla National Park',
    image: '/src/assets/images/v9.jpg',
    youtube_link:"https://youtu.be/lnVJUj0KiXU?si=RVafQzzhGshtkoxI"
  },
];

const handleClick = (link) => {
    window.open(link, "_blank");

}

    return (
    <>
        <div className='picture_header'>
            {/* <img src='/src/assets/images/pictures_header.jpg' width="100%" height="500px" ></img> */}
            <h1 className="text-end page-title">Videos for you</h1>
        </div>
        <div className="pictures-page">
        <Container>
            <Row className="g-4">
            {pictureData.map((picture, index) => (
                <Col key={index} sm={12} md={6} lg={3}>
                <Card className="picture-card"  onClick={() => handleClick(picture.youtube_link)}>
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
  
}

export default Videos