// src/components/VisualLibrary.jsx
import { Card, Container, Row, Col } from 'react-bootstrap';
import './VisualLibrary.css'; // custom CSS for hover effects
import { useNavigate } from 'react-router-dom';

const cards = [
  {
    id: 1,
    title: 'Pictures',
    img: '/src/assets/images/statue.jpg', // change to your local images
    clickable: true,
    link:"/pictures"
  },
  {
    id: 2,
    title: 'Video',
    img: '/src/assets/images/var66.jpg',
    clickable: true,
    link: '/videos',
  },
  {
    id: 3,
    title: 'Virtual Tour',
    img: '/src/assets/images/var11.jpg',
    clickable: true,
    link: '/virtual-tour',
  },
];

const VisualLibrary = () => {
  const navigate = useNavigate();

  const handleClick = (card) => {
    if (card.clickable && card.link) {
      navigate(card.link);
    }
  };

  return (
    <div className='visual_container'>
    <Container className="my-5">
      <h2 className="text-center mb-4">Visual Library - See, Hear and Visit</h2>
      <Row className="g-4 justify-content-center">
        {cards.map((card) => (
          <Col xs={12} md={4} key={card.id}>
            <div
              className={`visual-card ${card.clickable ? 'clickable' : ''}`}
              onClick={() => handleClick(card)}
            >
              <Card className="bg-dark text-white">
                <Card.Img src={card.img} alt={card.title} />
                {card.clickable && (
                  <div className="overlay">
                    <div className="overlay-text">{card.title}</div>
                  </div>
                )}
              </Card>
            </div>
          </Col>
        ))}
      </Row>
    </Container>
    </div>
  );
};

export default VisualLibrary;
