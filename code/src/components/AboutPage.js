import React from 'react'
import Carousel from 'react-bootstrap/Carousel'
import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import Card from 'react-bootstrap/Card'
import Button from 'react-bootstrap/Button'
import Header from '../includes/header'
import Navbar from 'react-bootstrap/Navbar'


const AboutPage = () => {
  return (
    <div>
      <center>
        <Header />
        <Carousel className="carousel slide container" >
          <Carousel.Item >
            <img
              className="d-block w-100"
              src="/assets/pic3.png"
              alt="First slide"
              width="900px" height="500"

            />
          </Carousel.Item>
          <Carousel.Item>
            <img className="d-block w-100 "
              src="/assets/pic2.png"
              alt="Second slide"
              width="900px" height="500" />
          </Carousel.Item>
          <Carousel.Item>
            <img
              className="d-block w-100"
              src="/assets/pic1.png"
              alt="Third slide"
              width="900px" height="500" />
          </Carousel.Item>
        </Carousel>
        <Container className="mt-4">
          <h1>About</h1>
          <p>Products Inventory is an application made using React JS.
            <br />
            Product Inventory is an application made using React JS. You can start
            oof by viewing products in inventory, search there to find the product
            you're looking for. This app will open up more features, once you
            sign in into this app. For that you need to register first, by
            providing a few basic details. Once you successfully register, you
            can sign in when you authenticated. When you become an authenticated
            user, you can do a lot of things, like viewing product details,
            adding products, deleting or modifying theme. You also have the option
            of deleting multiple products in one go.
          </p>
        </Container>
      </center>
    </div>
  )
}

export default AboutPage;