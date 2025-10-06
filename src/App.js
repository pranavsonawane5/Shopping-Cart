import MainNavigation from "./Components/Navigation";
import Home from './Pages/Home'
import Items from './Pages/Items';
import ViewCart from './Pages/ViewCart';
import Payment from './Pages/Payment';
import OrderPlaced from './Pages/OrderPlaced'
import { BrowserRouter as Router, Switch, Route } from "react-router-dom";
import { useState } from "react";
import ViewWishlist from "./Pages/ViewWishlist";

function App() {
  const [cart, setCart] = useState([])
  const [wishlist, setWishlist] = useState([])
  const [totalAmount, setTotalAmount] = useState(0)
  return (
    <div>
      <Router>
      <MainNavigation />
        <Switch>
          <Route exact path="/">
              <Home />
          </Route>
          <Route path="/items/:choice">
              <Items {...{cart, setCart, wishlist, setWishlist }}/>
          </Route>
          <Route path="/view-cart">
              <ViewCart {...{cart, setCart, totalAmount, setTotalAmount}}/>
          </Route>
          <Route path="/Payment">
              <Payment {...{setCart, totalAmount}}/>
          </Route>
          <Route path="/orderPlaced">
              <OrderPlaced/>
          </Route>
          <Route path="/view-wishlist">
            <ViewWishlist {...{wishlist, setWishlist, cart, setCart}} />
          </Route>
        </Switch>
      </Router>
    </div>
  );
}

export default App;
