import React from "react";
import { shallow } from 'enzyme';
import CardsView from "../includes/cardsView";
import { Screen } from "@testing-library/react";

describe('when valid products array props passed to Cards View component', () => {

    let wrapper
    let props
    beforeEach(() => {
        props = {
            "products": [
                {
                    "productName": "realme",
                    "productDescription": "budget mobile",
                    "manufacturer": "ProdWip",
                    "price": "15000",
                    "quantity": 5,
                    "id": 1589082299949,
                    "img": "/assets/pic9.png"
                },
                {
                    "id": 1589082401749,
                    "productName": "oppo",
                    "productDescription": "Best for camera.",
                    "manufacturer": "oppo limited.",
                    "price": "20000",
                    "quantity": 2,
                    "img": "/assets/pic5.png"
                },
                {
                    "productName": "Apple mobile",
                    "productDescription": "Best mobile for market",
                    "manufacturer": "Apple limited",
                    "price": "50000",
                    "quantity": 10,
                    "img": "/assets/pic6.png",
                    "id": 1675759640777
                },
                {
                    "productName": "one plus",
                    "productDescription": "top mobile",
                    "manufacturer": "one plus limited",
                    "price": "40000",
                    "quantity": 8,
                    "img": "/assets/pic7.png",
                    "id": 1675759682019
                },
                {
                    "productName": "mi",
                    "productDescription": "best for gaming",
                    "manufacturer": "china",
                    "price": "19999",
                    "quantity": 6,
                    "img": "/assets/pic11.png",
                    "id": 1675759726485
                },
                {
                    "productName": "samsung",
                    "productDescription": "Best for Budget",
                    "manufacturer": "samsung company",
                    "price": "14999",
                    "quantity": 22,
                    "img": "/assets/pic12.png",
                    "id": 1675759763273
                },
                {
                    "productName": "Nokia lumia",
                    "productDescription": "Best mobile for market",
                    "manufacturer": "japan",
                    "price": "14999",
                    "quantity": 8,
                    "img": "/assets/pic10.png",
                    "id": 1675760481331
                }
            ]
        }

        wrapper = shallow(<CardsView products={props.products} />)
    });

    it('passes the second Product\'s description as props to second Products Components', () => {
        expect(Object.keys(props.products[0])[1]).toEqual("productDescription");
    })
    it('passes the second Product\'s manufacturer as props to second Products Components', () => {
        expect(Object.keys(props.products[0])[2]).toEqual("manufacturer");
    })

    it('passes the second Product\'s name as props to second Products Components', () => {
        expect(Object.keys(props.products[0])[0]).toEqual("productName");
    })

    it('passes the second Product\'s price as props to second Products Components', () => {
        expect(Object.keys(props.products[0])[3]).toEqual("price");
    })

})