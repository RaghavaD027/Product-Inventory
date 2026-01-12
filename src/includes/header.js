import React from 'react'
import Navbar from 'react-bootstrap/Navbar'
import Nav from 'react-bootstrap/Nav'
import UserActions from '../actions/UserActions'
import Button from 'react-bootstrap/Button'
import { withRouter } from 'react-router-dom'
import UserStore from '../stores/UserStore'
import UserApi from '../data/UserApi'

class Header extends React.Component {
  constructor(props) {
    super(props)
    this.state = {
      user: ""
    }
  }

  componentDidMount() {
    //const currentUser = UserStore.getCurrentUser()
    const userId = UserStore.getCurrentUser()
    UserApi.getUserById(userId, (user) => {
      this.setState({ user })
    })
  }

  render() {
    const currentUser = UserStore.getCurrentUser()
    return (
      <div>
        <Navbar bg="primary" expand="lg" variant="dark">
          <Navbar.Brand href="/">Products Inventory</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="mr-auto">
              <Nav.Link href="/">About</Nav.Link>
              <Nav.Link href="/viewProducts">Products</Nav.Link>
              <Nav.Link href="/topViewedProducts">Top Viewed Products</Nav.Link>
              <Nav.Link href="/cart">Cart</Nav.Link>
            </Nav>

            {/* {currentUser ? <NavDropdown.Item href="/addNewProduct">Add New Products</NavDropdown.Item> : null} */}
            {currentUser ? (
              <Navbar.Text>
                <i>Hello,</i>&nbsp;
                {/* <i class="fa fa-user-circle-o" style={{ fontSize: "20px" }}></i> */}
                <a href={`/userDetails/${this.state.user.id}`}>
                  {this.state.user.firstName}&nbsp;
                </a>
                <a href={`/userDetails/${this.state.user.id}`}>
                  <img src="/assets/pic8.png" alt="Profile" style={{ width: "30px", height: "40" }} />
                </a>
              </Navbar.Text>
            ) : null}
            &nbsp;&nbsp;
          </Navbar.Collapse>
          {currentUser ?
            <Button className="btn btn-danger"
              onClick={() => {
                if (window.confirm("Are you sure want to Logged Out?")) {
                  UserActions.signoutUser()
                }
                this.props.history.push('/')
              }}>Log Out
            </Button> : null}
          {!currentUser ? <Button className="btn btn-outline-light"
            onClick={() => {
              //UserActions.signoutUser()
              this.props.history.push('/signIn');
            }}>Sign In
          </Button> : null}
        </Navbar>
      </div >
    );
  }
}

export default withRouter(Header);