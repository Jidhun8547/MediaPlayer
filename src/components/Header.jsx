import { Navbar, Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function Header() {
  return (
    <>
    
    <Navbar bg="dark" variant="light" expand="lg" className="mb-4 border-bottom- border-info">
      
      <Container>
        
        <Link to={'/'} style={{ textDecoration: 'none' }}>
                <Navbar.Brand  className="text-primary"><i className="fa-solid fa-music fa-2x text-primary "></i>  <span className='ms-2 ' style={{fontFamily:'Dancing Script ',fontSize:'3rem '}}> Video songs Player</span>    </Navbar.Brand>

        </Link>        
        
      </Container>
    </Navbar>
    </>
  );
}

export default Header;