//render choice items
import { useEffect, useState,} from 'react';
import { useParams } from "react-router-dom";
import ChoiceItem from "../Components/ChoiceItem";
import {Container, Row, Col} from 'react-bootstrap'

const Items = ({cart, setCart, wishlist, setWishlist }) => {
    const { choice } = useParams() //book/phone/grocery
    const [data, setData] = useState(null)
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
        .then((jsonData) => {
            setData(jsonData)
        })
        .catch((e) => {
            console.log(e)
        })

    }

    useEffect (() => {
        getData()
    }, [])

    
    if(data){
        var organizedData = []; //handy while rendering
        const chosen_items = data[choice].items //object of objects 
        const item_ids_arr = Object.keys(chosen_items)
        const size = item_ids_arr.length
        
        for(var i=0; i<size; i=i+3){
            var gropuOf3 = [];
            const item_id = item_ids_arr[i]
            const item_id1 = item_ids_arr[i+1]
            const item_id2 = item_ids_arr[i+2]
            if(i<size){
                gropuOf3.push(chosen_items[item_id])
            }
            if(i+1<size){
                gropuOf3.push(chosen_items[item_id1])
            }
            if(i+2<size){
                gropuOf3.push(chosen_items[item_id2])
            }
            organizedData.push(gropuOf3)
        }
    }
    

    return (
        <Container>
        <h2 className='text-center'>{choice}</h2>
        {data &&
            <div>
                {organizedData.map((group, i) => { //a group is abundle of 3 items(from the chosen items)
                    return <Container key = {i}>
                        <Row style={{justifyContent: 'center'}}>
                            {group[0] && <Col lg={3}>   
                                {<ChoiceItem {...{item: group[0], cart, setCart, wishlist, setWishlist }}  key = {i}/>}
                            </Col>}
                            {group[1] && <Col lg={3}>
                                {<ChoiceItem {...{item: group[1], cart, setCart, wishlist, setWishlist }}  key = {i}/>}
                            </Col>}
                            {group[2] && <Col lg={3}>
                                {<ChoiceItem {...{item: group[2], cart, setCart, wishlist, setWishlist }}  key = {i}/>}
                            </Col>}
                        </Row>
                    </Container>
                })}
            </div>
        }
        </Container>
    );
}
 
export default Items;