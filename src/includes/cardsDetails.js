import React from 'react'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import Container from 'react-bootstrap/Container'
import Card from 'react-bootstrap/Card'
import ListGroup from 'react-bootstrap/ListGroup'
import { addDetailsToCard } from '../api/axios';
import ListGroupItem from 'react-bootstrap/ListGroupItem'
import { withRouter } from 'react-router-dom'
import ProductApi from '../data/ProductApi';
import Button from 'react-bootstrap/Button'

import { add } from "lodash";

class CardsDetails extends React.Component {
  constructor(props) {
    super(props)
  }
  add = async (product) => {
    console.log(product);
    await addDetailsToCard(product);
  };

  render() {
    if (this.props.product.productName != undefined) {
      ProductApi.addProductView(this.props.product.productName)
    }

    return (
      <div>
        <Container className="mt-5">
          <Row>
            <Col>
            </Col>
            <Col>
              <Card style={{ width: '25rem', height: "35rem" }}>
                <Card.Body style={{ backgroundColor: "rgb(222, 215, 250)" }}>
                  {/* <Card.Img variant="top" src={`https://picsum.photos/seed/${this.props.match.params.id}/478/185`} /> */}
                  <Card.Img variant="top" src={"/assets/pic14.png"} style={{
                    height: "200px",
                    width: "200px",
                  }} />

                  <Card.Title >
                    <u>{this.props.product.productName}</u>
                  </Card.Title >
                  <Card.Text >
                    <b >Know More About this Product:</b> <br />
                    {this.props.product.productDescription}
                  </Card.Text>

                </Card.Body>
                <ListGroup className="list-group-flush">
                  <ListGroupItem style={{ backgroundColor: "rgb(222, 215, 250)" }}>
                    <b>Manufacturer: </b>
                    {this.props.product.manufacturer}
                  </ListGroupItem>
                  <ListGroupItem style={{ backgroundColor: "rgb(222, 215, 250)" }}>
                    <b>Price: </b>{this.props.product.price} INR</ListGroupItem>
                  <ListGroupItem style={{ backgroundColor: "rgb(222, 215, 250)" }}>
                    <b>Quantity: </b>
                    {this.props.product.quantity}
                  </ListGroupItem>
                </ListGroup>
                <Card.Body style={{ backgroundColor: "rgb(222, 215, 250)" }}>
                  <Card.Link
                    href="#" onClick={() => {
                      if (window.confirm("Are you sure want to add to cart?")) {
                        console.log(this.props.product);
                        this.add(this.props.product);
                        this.props.history.push("/viewProducts");
                      }
                    }}>
                    <Button variant="primary" >
                      Add to Cart
                    </Button>
                  </Card.Link>
                  <Card.Link
                    href={`/editProduct/${this.props.match.params.id}`}>
                    <button type="button" class="btn btn-info">
                      Edit
                    </button>
                  </Card.Link>

                  <Card.Link
                    href="#" onClick={() => {
                      if (window.confirm("Are you sure want to delete?")) {
                        ProductApi.deleteProduct(
                          this.props.match.params.id,
                          () => {
                            this.props.history.push("/viewProducts");
                          }
                        );
                      } else {
                        this.props.history.push("/viewProducts");
                      }
                    }}>
                    <button type="button" class="btn btn-danger">
                      Delete
                    </button>

                  </Card.Link>
                </Card.Body>
              </Card>

            </Col>
            <Col>
            </Col>
          </Row>
        </Container>
      </div>
    );
  }
}

export default withRouter(CardsDetails);