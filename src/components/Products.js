import React from 'react';
import { Link } from 'react-router-dom'
import Form from 'react-bootstrap/Form'
import UserStore from '../stores/UserStore'
import Button from 'react-bootstrap/Button'
import { Card } from "react-bootstrap"

export default class Product extends React.Component {
  constructor(props) {
    super(props);
    this.handleChange = this.handleChange.bind(this);
  }
  clickHandler = () => {
    if (
      window.confirm(`Are you sure you want to view ${this.props.productName}`)
    ) {

    } else {
      window.location = "/viewProducts";
    }
  };

  handleChange(evt) {
    this.props.onCheck(this.props.productId, evt.target.checked);
  }
  render() {
    const currentUser = UserStore.getCurrentUser();
    return (
      <Card
        style={{
          backgroundColor: "#F0F8FF",
          fontFamily: "sans-serif",
          fontSize: "20px",
          padding: "2px",
          width: "18rem"


        }}
      >
        {
          this.props.columns.productName ? (
            <Link to={`/productDetails/${this.props.productId}`} onClick={this.clickHandler}>{this.props.productName}</Link>) : null}
        {this.props.columns.manufacturer ? <td> Manufacturer:{this.props.manufacturer}</td> : null}
        {this.props.columns.price ? <td> Price:{this.props.price}/-</td> : null}
        {this.props.columns.quantity ? <td>Quantity:{this.props.quantity}</td> : null}
        {this.props.columns.edit ? <td> {this.props.edit}</td> : null}
        {
          this.props.columns.checkToSelect ? (
            <td>
              <Form.Check aria-label="option 1" onChange={this.handleChange} />
            </td>) : null}
        {
          currentUser ? (
            this.props.columns.edit ? (
              <Button
                variant="outline-success" size="sm" href={`/editProduct/${this.props.productId}`}> Edit </Button>) : null)
            : this.props.columns.edit ? (
              <Button variant="outline-success" size="sm" disabled>
                Edit
              </Button>) : null
        }
      </ Card >
    );
  }
}
