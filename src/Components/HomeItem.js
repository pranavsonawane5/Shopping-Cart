import {Link} from 'react-router-dom'

import classes from './HomeItem.module.css' 
import React from 'react'
import {Card} from 'react-bootstrap'

const HomeItem = (props) => {
    return ( 
        <div className="d-flex justify-content-center" style={{margin: '2%'}} >
            <div className={classes.zoom}>
                <Card className="text-center" bg={props.bg} text={props.text}>
                    
                    <Card.Header style={{margin: '1%'}}><b>{props.type}</b></Card.Header>

                    <Card.Body>
                        <Card.Text><b>
                        {props.description}</b>
                        </Card.Text>
                        
                    </Card.Body>

                    <Card.Footer>
                        <Link to={`/items/${props.type}`} className = {classes.link}><b>View products</b></Link>
                    </Card.Footer>
                </Card>
            </div>
        </div>
    );
}
 
export default HomeItem;