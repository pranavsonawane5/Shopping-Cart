import {Link} from 'react-router-dom'
import {Container, Button } from 'react-bootstrap' 
import {BsCheck} from 'react-icons/bs';

const OrderPlaced = () => {
    return ( 
        <>
            <Container className='text-center' style={{marginBottom: '3%'}}>
                <Button variant='success' 
                style={{borderRadius:'50%', padding: '3%',cursor:'default'}} 
                >
                <BsCheck style={{fontSize: '1000%'}}/>
                </Button>
            </Container>
            <Container className='text-center'>
                <Link to='/' style={{textDecoration: 'None', color: 'white'}}><Button variant='dark' size="lg">Shop more!</Button></Link>
            </Container>
        </>
        
    );
}
 
export default OrderPlaced;