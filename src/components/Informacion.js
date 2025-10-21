import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import procesador from '../../public/assets/images/procesador.jpg';



//al momento de hacer la card debe estar dentro de un div

function BasicExample() {
  return (
    <Card style={{ width: '18rem' }}>
      <Image src={procesador}  />
      <Card.Body>
        <Card.Title>Card Title</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </Card.Text>
        <Button variant="primary">Go somewhere</Button>
      </Card.Body>
    </Card>
  );
}


export default BasicExample;


