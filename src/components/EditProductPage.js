import React from 'react';
import Header from '../includes/header'
import Card from 'react-bootstrap/Card'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import EditProductForm from '../includes/editProductForm'
import ProductActions from '../actions/ProductActions'
import { withRouter } from 'react-router-dom'
import ProductApi from '../data/ProductApi';
import UserStore from '../stores/UserStore';

class EditProductPage extends React.Component {
    constructor(props) {
        super(props);
        this.updateProduct = this.updateProduct.bind(this);
        this.state = {
            product: undefined,
        };
        if (UserStore.getCurrentUser() == undefined) {
            alert("you are not signed in! sign in?");
            props.history.push("/signin");
        }

    }

    componentDidMount() {
        const productId = this.props.match.params.id;
        ProductApi.getProductById(productId, (product) => {
            this.setState({ product });
            console.log(product);
        });

    }

    updateProduct(product) {
        if (window.confirm("Are you sure want to update the product?")) {
            ProductActions.updateProductMethod(product);
            alert("Product Updated Successfully!");
            this.props.history.push('/viewProducts');
            window.location.reload();
        } else {
            this.props.history.push("/viewProducts");
        }

    }
    render() {
        return (
            <div>
                <Header />
                <Container>
                    <Row>
                        <Col></Col>
                        <Col xs={5}>
                            <Card className="text-center mt-5">
                                <Card.Body style={{ backgroundColor: "rgb(222, 215, 250)" }}>
                                    <Card.Title>Edit Product</Card.Title>
                                    <Card.Text>
                                        <EditProductForm
                                            onUpdate={this.updateProduct}
                                            product={this.state.product} />
                                    </Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col></Col>
                    </Row>
                </Container>

            </div>
        );
    }
}

export default withRouter(EditProductPage);