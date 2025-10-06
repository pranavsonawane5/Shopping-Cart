import {Link} from 'react-router-dom'
import {Container, Button } from 'react-bootstrap'
import {FaPlus} from 'react-icons/fa';
import WishlistItem from "../Components/WishlistItem";
import {useEffect} from 'react'

const ViewWishlist = ({wishlist, setWishlist, cart, setCart}) => {
    useEffect(() => {
    }, [wishlist])
    return (
        <Container>
            {console.log(wishlist)}
            <div className="d-flex justify-content-between">
                <h1>Wishlist</h1>
                <Link to = "/">
                    <Button variant="success" style={{borderRadius: "10%"}}>
                        <FaPlus style={{fontSize: "180%"}}/>
                    </Button>
                </Link>
            </div>

            {wishlist.length>0 && wishlist.map((item, i)=> {
                return <WishlistItem {...{item, wishlist, setWishlist, cart, setCart}} key={i}/>
                
            })}
            
            {wishlist.length===0 && 
            <Container className='text-center'>
            No Items added!
            </Container>}

        </Container> 
    );
}
 
export default ViewWishlist;