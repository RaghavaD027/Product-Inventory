import React from 'react'
import Header from '../includes/header'
import Card from 'react-bootstrap/Card'
import UserApi from '../data/UserApi'
import UserStore from '../stores/UserStore'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import Container from 'react-bootstrap/Container'
import ListGroup from 'react-bootstrap/ListGroup'

class UserDetailsPage extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            user: ""
        }
        if (UserStore.getCurrentUser() == undefined) {
            alert("User not signed in.")
            props.history.push('/viewProducts')
        }
    }

    componentDidMount() {
        const userId = UserStore.getCurrentUser()
        UserApi.getUserById(userId, (user) => {
            this.setState({ user })
        })
    }

    render() {
        return (
            <div>
                <Header />
                <Container className="mt-3">
                    <Row>
                        <Col></Col>
                        <Col md="auto">
                            <Card style={{ width: '50rem', fontSize: "30px", backgroundColor: "rgb(222, 215, 250)" }}>
                                <Card.Img variant="bottom"
                                    src={"/assets/pic8.png"}
                                    style={{ width: "400px", height: "400px", alignItems: "center", marginLeft: "200px" }}
                                />
                                <Card.Header><i>Hello, </i>
                                    <b>{this.state.user.firstName} {this.state.user.lastName}</b></Card.Header>
                                <ListGroup variant="flush" >
                                    <ListGroup.Item style={{ backgroundColor: "rgb(222, 215, 250)" }}><b >User Id:</b> {this.state.user.email}</ListGroup.Item>
                                    <ListGroup.Item style={{ backgroundColor: "rgb(222, 215, 250)" }}><b> Password:</b> {this.state.user.password}</ListGroup.Item>
                                    <ListGroup.Item style={{ backgroundColor: "rgb(222, 215, 250)" }}><b>Location:</b> {this.state.user.location}</ListGroup.Item>
                                    <ListGroup.Item style={{ backgroundColor: "rgb(222, 215, 250)" }}><b> Mobile:</b> {this.state.user.mobileNumber}</ListGroup.Item>
                                </ListGroup>
                            </Card>
                        </Col>
                        <Col></Col>
                    </Row>
                </Container>

            </div>
        )
    }
}
export default UserDetailsPage;