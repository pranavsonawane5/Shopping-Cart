import { useState } from 'react';
import {Form, Button, Col, Row, Container, Modal} from 'react-bootstrap'
import { Link } from "react-router-dom";

const Payment = ({setCart, totalAmount}) => {

    const [modeOfPayment, setModeOfPayment] = useState('card')
    const [modalShow, setModalShow] = useState(false);

    function ConfirmOrder(props){
        return (
            <Modal
            {...props}
            size="lg"
            aria-labelledby="contained-modal-title-vcenter"
            centered
            >   
                <Modal.Header>
                    <Modal.Title id="contained-modal-title-vcenter">
                    Confirm Order?
                    
                    </Modal.Title>
                    
                </Modal.Header>

                <Modal.Body className="show-grid">
                    <Container className='text-center'>
                        <Row>
                            <Col lg={4}> {/* clear cart only if confirm */}
                                <Link to = "/orderPlaced"><Button variant='success' onClick = {()=> setCart([])}>Confirm</Button></Link>
                            </Col>
                            <Col lg={4}>
                                <p style={{margin: '2%'}}>Total Amount - INR {totalAmount}</p>
                            </Col>
                            <Col lg={4}>
                                <Button variant='danger'onClick={props.onHide}>Cancel</Button>
                            </Col>
                        </Row>
                    </Container>
                </Modal.Body>

            </Modal>
        );
    }


    return (

        <Container>
        
            <Form onSubmit={(e) => {e.preventDefault();setModalShow(true)}}>
                <Row className="mb-3">
                    <Form.Group as={Col} controlId="formGridName">
                    <Form.Label>Name</Form.Label>
                    <Form.Control type="text" placeholder="Name" required />
                    </Form.Group>
                </Row>
                
                <Row className="mb-3">
                    <Form.Group as={Col} controlId="formGridCountry">
                    <Form.Label>Country</Form.Label>
                    <Form.Control type="text" placeholder="Country" required />
                    </Form.Group>

                    <Form.Group as={Col} controlId="formGridState">
                    <Form.Label>State</Form.Label>
                    <Form.Control type="text" placeholder="State" required/>
                    </Form.Group>
                </Row>

                <Row className="mb-3">
                    <Form.Group as={Col} controlId="formGridAddress">
                    <Form.Label>Address</Form.Label>
                    <Form.Control as="textarea" rows={3} placeholder="Address" required />
                    </Form.Group>
                </Row>

                <Row className="mb-3">
                    <fieldset>
                        <Form.Group as={Row} className="mb-3">
                        <Form.Label as="legend" column sm={2}>
                            Payment Method
                        </Form.Label>
                        <Col sm={10}>
                            <Form.Check
                            type="radio"
                            label="Via card"
                            name="formHorizontalRadios"
                            id="formHorizontalRadios1"
                            checked="true"
                            onClick = {() => {setModeOfPayment('card')}}
                            />
                            <Form.Check
                            type="radio"
                            label="Cash on delivery"
                            name="formHorizontalRadios"
                            id="formHorizontalRadios2"
                            onClick = {() => {setModeOfPayment('cod')}}
                            />
                        </Col>
                        </Form.Group>
                    </fieldset>
                </Row>

                {modeOfPayment==='card' &&
                    <>
                        <Row className="mb-3">
                            <Form.Group as={Col} controlId="formGridCardName">
                            <Form.Label>Card Name</Form.Label>
                            <Form.Control type="text" placeholder="Card Name" required/>
                            </Form.Group>
                        </Row>

                        <Row className="mb-3">
                            <Form.Group as={Col} controlId="formGridCardNumber">
                            <Form.Label>Card Number</Form.Label>
                            <Form.Control type="text" pattern="[0-9]*" minLength="20" maxLength="20" placeholder="" required/>
                            </Form.Group>
                        </Row>

                        <Row className="mb-3">

                            <Form.Group as={Col} controlId="formGridMonth">
                            <Form.Label>Month</Form.Label>
                            <Form.Control type="number" placeholder="MM" min="01" max="12" required/>
                            </Form.Group>

                            <Form.Group as={Col} controlId="formGridYear">
                            <Form.Label>Year</Form.Label>
                            <Form.Control type="number" placeholder="YYYY" min="2021" max="2041" required/>
                            </Form.Group>
                            
                        </Row>
                    </>
                }

                <Button variant="info" type="submit">
                    Submit
                </Button>
            </Form>

            <ConfirmOrder
                show={modalShow}
                onHide={() => setModalShow(false)
                }
            />
        </Container>
    );
}
 
export default Payment;

