import { Card, Row, Col, Button, Container} from 'react-bootstrap'
import classes from './WishlistItem.module.css' 
import { RiDeleteBin6Fill } from 'react-icons/ri';

const removeItemHandler = (id, wishlist, setWishlist) => {
    const wishlist_ = wishlist
    const updatedWishlist = wishlist_.filter((item) => {
        return (item.id!==id)
    })
    setWishlist(updatedWishlist)
}

const moveToCartHandler = (item, wishlist, setWishlist, cart, setCart) => {
    var flag = false
    for(var i=0; i<cart.length; i++){
        if(cart[i].id===item.id){
            flag = true
        }
    }
    if(!flag){
        const cart_ = cart
        cart_.push({name: item.name, description: item.description, cost: item.cost, id: item.id, url: item.url, deliveryCharges: item.deliveryCharges, qty: 1})
        setCart(cart_);
    }

    removeItemHandler(item.id, wishlist, setWishlist)
}

const WishlistItem = ({item, wishlist, setWishlist, cart, setCart}) => {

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
                        <Card.Text>Cost per unit - INR {item.cost}</Card.Text>
                        <Card.Text>Description - {item.description}</Card.Text>
                    </Col>
                </Row>
            </Card.Body>

            <Card.Footer className="text-muted">
                <Container>
                    <Row>
                        <Col>
                            <Button variant='danger'
                            style = {{margin: '0.6%'}}
                            onClick={() => removeItemHandler(item.id, wishlist, setWishlist)} 
                            >Remove <RiDeleteBin6Fill/>
                            </Button>
                            <Button variant='success' 
                            style = {{margin: '0.6%'}}
                            onClick={() => moveToCartHandler(item, wishlist, setWishlist, cart, setCart)} 
                            >Move To Cart
                            </Button>
                        </Col>
                    </Row>
                </Container>
            </Card.Footer>

        </Card>
    );
}
 
export default WishlistItem;