import CartItem from "../Components/CartItem";
import {Link} from 'react-router-dom'
import {Container, Button, Row } from 'react-bootstrap'
import {FaPlus} from 'react-icons/fa';
import {useEffect} from 'react'

const ViewCart = ({cart, setCart, totalAmount, setTotalAmount}) => {
    useEffect(() => {
    }, [cart])
    var amount = 0
    return (
        <Container>
            {console.log(cart)}
            <div className="d-flex justify-content-between"> {/*heading*/}
                <h1>My Cart</h1>
                <Link to = "/">
                    <Button variant="success" style={{borderRadius: "10%"}}>
                        <FaPlus style={{fontSize: "180%"}}/>
                    </Button>
                </Link>
            </div>

            {cart.length>0 && cart.map((item, i)=> { //items if any
                return <CartItem {...{item, cart, setCart, totalAmount, setTotalAmount}} key={i}/>
                
            })}

            { //finding out total (appending to amount by iterating through cart items)
                cart.length>0 && cart.forEach(item => {
                    amount = amount + (item.cost*item.qty) + item.deliveryCharges
                })
                
            }

            {cart.length===0 &&  //empty cart
            <Container className='text-center'>
            No Items added!
            </Container>}


            {amount>0 && //final payable amount displayed conditionally
            <div style={{marginBottom: '8%', marginTop: '2%'}}>
            
                <hr/>
                <Container className='text-center'>
                    <Row>
                        <b>TOTAL - INR {amount}</b>
                    </Row>
                    <Row style={{marginTop: "1%"}}>
                    <Link to = '/Payment' style={{textDecoration: 'none', color: 'black', fontWeight: 'bold'}}><Button variant="success" style={{width:'100%'}} onClick = {() => setTotalAmount(amount)}>Place Order</Button></Link>
                    </Row>
                </Container>
                
            </div>}
            
            

        </Container> 
    );
}
 
export default ViewCart;