import React from 'react'
import { useState} from 'react'
import {Card, Button, Modal, Row, Col,Container} from 'react-bootstrap'
import {Link} from 'react-router-dom'
import classes from './ChoiceItem.module.css'
import { FaShoppingCart, FaBookmark } from 'react-icons/fa';

const addToCartHandler = (name, description, cost, id, url, deliveryCharges, cart, setCart) => {
    var flag = false
    for(var i=0; i<cart.length; i++){
        if(cart[i].id===id){
            flag = true
        }
    }
    if(!flag){
        const cart_ = cart
        cart_.push({name, description, cost, id, url, deliveryCharges, qty: 1})
        setCart(cart_);
    }
}

const addToWishlistHandler = (name, description, cost, id, url, deliveryCharges, wishlist, setWishlist) => {
    var flag = false
    for(var i=0; i<wishlist.length; i++){
        if(wishlist[i].id===id){
            flag = true
        }
    }
    if(!flag){
        const wishlist_ = wishlist
        wishlist_.push({name, description, cost, id, url, deliveryCharges})
        setWishlist(wishlist_);
    }
}

function DetailView(props){
    return (
        <Modal
        {...props}
        size="lg"
        aria-labelledby="contained-modal-title-vcenter"
        centered
        >
            <Modal.Header>
                <Modal.Title id="contained-modal-title-vcenter">
                {props.details.name}
                </Modal.Title>

                <Link to={`/view-cart`} className = {classes.link_} 
                onClick={() => addToCartHandler(props.details.name, props.details.description, props.details.cost, props.details.id, props.details.url, props.details.deliveryCharges, props.details.cart, props.details.setCart)}>
                <Button variant='success'><FaShoppingCart /> Add To Cart</Button></Link>

            </Modal.Header>

            <Modal.Body className="show-grid">
                <Container>
                    <Row>
                        <Col lg={4}>
                            <img src={require(`../static/${props.details.url}`).default}  
                            className="img-fluid"
                            alt={props.details.name}/>
                        </Col>
                        <Col lg={8}>
                            <p><b>{props.details.name}</b></p>
                            <p>Cost - INR {props.details.cost}</p>
                            <p>Description - {props.details.description}</p>
                        </Col>
                    </Row>
                </Container>
            </Modal.Body>

            <Modal.Footer>
                <Button variant='info'><Link to={`/view-wishlist`} className = {classes.link_ } 
                onClick={() => addToWishlistHandler(props.details.name, props.details.description, props.details.cost, props.details.id, props.details.url, props.details.deliveryCharges, props.details.wishlist, props.details.setWishlist)}
                ><FaBookmark /> Wishlist</Link></Button>
                <Button variant='danger'onClick={props.onHide}>Close</Button>
            </Modal.Footer>
        </Modal>
    );
}

const ChoiceItem = ({ item, cart, setCart, wishlist, setWishlist }) => {
    const [modalShow, setModalShow] = useState(false);
    const {name, description, cost, id, url, deliveryCharges} = item
    return (
        <>
            <div className = {classes.cardLink} onClick={() => setModalShow(true)}> 
                <Card className = {classes.card_}>

                    <div className = {classes.zoom}>
                        <Card.Img variant="top" src={require(`../static/${url}`).default} alt={name}/>
                        <Card.Body>
                            <Card.Title><b>{name}</b></Card.Title>
                            <Card.Text>
                            Cost - INR {cost}
                            </Card.Text>
                        </Card.Body>
                    </div>

                    <Button className = {classes.addToCartButton} onClick={() => addToCartHandler(name, description, cost, id, url, deliveryCharges, cart, setCart)}>
                    <Link to={`/view-cart`} className = {classes.link}><FaShoppingCart />Add To Cart</Link></Button>

                    <Button className = {classes.wishlistButton}><Link to={`/view-wishlist`} className = {classes.link}
                    onClick={() => addToWishlistHandler(name, description, cost, id, url, deliveryCharges, wishlist, setWishlist)}
                    ><FaBookmark /> Wishlist</Link></Button>

                </Card>
            </div>

            <DetailView
                show={modalShow}
                details={{name, description, cost, id, url, deliveryCharges, cart, setCart, wishlist, setWishlist}}
                onHide={() => setModalShow(false)
                }
            />
        </>
    );
}
 
export default ChoiceItem;