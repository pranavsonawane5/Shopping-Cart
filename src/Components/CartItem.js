import { useState, useEffect } from 'react'
import { Card, Row, Col, Button, ButtonGroup, Container} from 'react-bootstrap'
import classes from './CartItem.module.css' 
import { RiDeleteBin6Fill } from 'react-icons/ri';
import {FaMinus, FaPlus} from 'react-icons/fa';

const removeItemHandler = (id, cart, setCart) => {
    const cart_ = cart
    const updatedCart = cart_.filter((item) => { //cart - an array of objects(object is item details)
        return (item.id!==id)
    })
    setCart(updatedCart)
}

const incrementCount = (cart, setCart, item, qty, setQty) => {
    const cart_ = cart
    for(const item_ of cart_){
        if(item_.id === item.id){
            item_.qty+= 1
        }
    }
    
    setQty(qty+1)
    setCart(cart_)
}


const decrementCount = (cart, setCart, item, qty, setQty) => {
    const cart_ = cart
    for(const item_ of cart_){
        if(item_.id === item.id){
            item_.qty-=1
        }
    }
    
    setQty(qty-1)
    setCart(cart_)
}



const CartItem = ({item, cart, setCart, setTotalAmount}) => {
    const [qty, setQty] = useState(item.qty)

    useEffect(()=>{
        setTotalAmount(qty*item.cost)
    }, [qty, item.cost, setTotalAmount])

    return ( 
        <Card className = {classes.itemCard}>

            <Card.Header>
                <Card.Title>{item.name}</Card.Title>
            </Card.Header>

            <Card.Body>
                <Row>
                    <Col lg={4} style={{justifyContent: 'center'}}>
                        <img src={require(`../static/${item.url}`).default}
                        alt={item.name}
                        className="img-fluid"
                        />
                    </Col>
                    <Col lg={8}>
                        <Card.Text><b>Quantity - {qty}</b></Card.Text>
                        <Card.Text>Cost per unit - INR {item.cost}</Card.Text>
                        <Card.Text>Description - {item.description}</Card.Text>
                        <Card.Text>Cost - INR {item.cost*qty}</Card.Text>
                        <Card.Text>Delivery charges - INR {item.deliveryCharges}</Card.Text>
                        <Card.Text><b>Total Item Cost - INR {item.cost*qty + item.deliveryCharges}</b></Card.Text>
                    </Col>
                </Row>
            </Card.Body>

            <Card.Footer className="text-muted">
                <Container>
                    <Row>
                        <Col>
                            <ButtonGroup aria-label="Second group" className={"me-2"}>
                                <Button variant="info" style = {{marginTop: '0.6%', marginBottom: '0.6%'}} //add
                                className = {classes.buttons} 
                                onClick = {() => incrementCount(cart, setCart, item, qty, setQty)}
                                ><FaPlus/> </Button> 

                                <Button className = {classes.quantity}  //display
                                style = {{marginTop: '0.6%', marginBottom: '0.6%'}}
                                disabled
                                >{qty}</Button>

                                {qty>1 && <Button variant="info" style = {{marginTop: '0.6%', marginBottom: '0.6%'}} //subtract
                                className = {classes.buttons} 
                                onClick = {() => decrementCount(cart, setCart, item, qty, setQty)}
                                ><FaMinus/></Button>}

                                {qty<=1 && <Button variant="info"  //disabled subtract
                                className = {classes.buttons}
                                disabled
                                ><FaMinus/></Button>}
                            </ButtonGroup>
                            <Button variant='danger'
                            className={classes.buttons} 
                            style = {{marginTop: '0.6%', marginBottom: '0.6%'}}
                            onClick={() => removeItemHandler(item.id, cart, setCart)} 
                            ><RiDeleteBin6Fill/>
                            </Button>
                        </Col>
                    </Row>
                </Container>
            </Card.Footer>

        </Card>
    );
}
 
export default CartItem;