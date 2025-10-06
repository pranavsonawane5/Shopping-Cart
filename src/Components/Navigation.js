import {Link} from 'react-router-dom'
import {useState, useEffect} from 'react'

import classes from './Navigation.module.css' 
import React from 'react'
import {Navbar, Nav, NavDropdown, Container} from 'react-bootstrap'
const MainNavigation = () => {

    const [data, setData] = useState('')

    const getData=()=>{

        fetch('../data.json',
        {
          headers : { 
            'Content-Type': 'application/json',
            'Accept': 'application/json'
           }
        }
        )
        .then((res) => {
            return res.json();
        })
        .then((resJSON) => {
            setData(resJSON)
        })
        .catch((e) => {
            console.log(e)
        })

    }

    useEffect (() => {
        getData()
    }, [])

    return (
        <div>
            <Navbar bg="dark" variant="dark" expand="lg" sticky="top">
                <Navbar.Brand>GoCarting</Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="mr-auto">
                    <Link to="/" className = {[classes.link , 'Nav.Link'].join(' ')}>Home</Link>
                    <Link to="/view-cart" className = {classes.link}>View Cart</Link>
                    <Link to="/view-wishlist" className = {classes.link}>Wishlist</Link>
                    {data && Object.keys(data).length>0 &&
                        <NavDropdown title="Items" id="basic-nav-dropdown">
                            {Object.keys(data).map((choice, i) => {
                                return <li key={i}><Container><Link to={`/items/${choice}`} className = {classes.linkItem}>{choice}</Link></Container></li>
                            })}
                        </NavDropdown>
                    }
                    </Nav>
                </Navbar.Collapse>
            </Navbar>
            <br />
        </div>
    );
}

export default MainNavigation;