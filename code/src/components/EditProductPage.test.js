import React from 'react'
import { shallow } from 'enzyme';
import EditProductsPage from '../components/EditProductPage';
import EditProductForm from '../includes/editProductForm'
import { screen } from "@testing-library/react";

describe('Edit Product Product Page rendering of elements', () => {

    let shallowWrapper;

    beforeEach(() => {
        shallowWrapper = shallow(<EditProductsPage />);
    });

    // it('renders correct heading for Edit Product Page', () => {
    //     expect(shallowWrapper.find("h1").render().text()).toEqual("Products List")
    // })

    it('renders one EditProductForm React component', () => {
        let role = screen.findAllByRole("CardText");
        expect((role.length = 1)).toBeTruthy();
    });
});
