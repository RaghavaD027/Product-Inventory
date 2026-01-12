import React, { useEffect, useState } from "react";
import {
    DecCartQuantity,
    deleteCartItems,
    getCardDetails,
    incCartQuantity,
} from "../api/axios";
import axios from "axios";
import { Link } from "react-router-dom";
import Header from "../includes/header";



const Cart = () => {
    const [products, setProducts] = useState([]);
    var totalCartPrice = 0;
    const retriveCart = async () => {
        const response = await getCardDetails();
        setProducts(response.data);
    };
    useEffect(() => {
        retriveCart();
    }, []);
    const handleDecrement = async (item) => {
        const response = await DecCartQuantity(item);
        console.log(response.status);
        window.location.reload(false);

    };
    const handleIncrement = async (item) => {
        const response = await incCartQuantity(item);
        console.log(response.status);
        window.location.reload(false);
    };
    const deleteCartItem = (e, cart_id) => {
        e.preventDefault();
        console.log(cart_id);
        const response = deleteCartItems(cart_id);
        window.location.reload(false);
    };
    const data = Array.from(products);
    return (
        <>
            <Header />

            <div className="table-responsive" >

                <table className="table table-bordered">
                    <thead  >
                        <tr >
                            <th> Product</th>
                            <th className="text-center"> Price</th>
                            <th className="text-center"> Quantity</th>
                            <th className="text-center"> Total Price</th>
                            <th> Remove</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((item) => {
                            totalCartPrice += item.price * item.quantity;
                            return (
                                <tr>
                                    <td width="10%"> {item.productName}</td>
                                    <td width="10%"> {item.price}</td>
                                    <td width="15%">
                                        <div className="input-group">
                                            <button type="button" onClick={() => handleDecrement(item)} className="btn btn-primary btn-sm">&nbsp; - &nbsp;</button>&nbsp;&nbsp;
                                            {item.quantity}&nbsp;&nbsp;
                                            <button type="button" onClick={() => handleIncrement(item)} className="btn btn-primary btn-sm">&nbsp; + &nbsp;</button>&nbsp;&nbsp;
                                        </div>
                                    </td>
                                    <td width="10%">{item.price * item.quantity}</td>
                                    <td width="10%">
                                        <button className="btn btn-danger" type="button" onClick={(e) => deleteCartItem(e, item.id)}> Remove</button>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>

                <div className="row" >
                    <div className="col-md-8"></div>
                    <div className="col-md-3" >
                        <dic className="card card-body mt-4" style={{ backgroundColor: "aqua" }}>
                            <h4 > Sub Total:
                                <span className="'float-end."> {totalCartPrice}</span>
                            </h4>
                            {/* <hr /> */}
                            {/* <Link to="/checkout" className="'btn btn-primary"> Checkout</Link> */}
                        </dic>
                    </div>
                </div>
            </div>


        </>
    );
};

export default Cart;

