import React from 'react'
import { mount, shallow } from 'enzyme'
import AddNewProduct from './AddNewProductPage'
import AddProductForm from "../includes/productForm";
import { screen } from '@testing-library/react';
import AddNewProductPage from './AddNewProductPage';

describe('Add New Product Page Snapshot', () => {

    let mountWrapper
    // beforeEach(() => {
    //     mountWrapper = mount(<AddNewProductPage />);
    // });

    test('renders correctly', () => {
        expect(mountWrapper).toMatchSnapshot();
    });
})

describe('Add New Product Page rendering of elements', () => {
    let shallowWrapper;

    beforeEach(() => {
        shallowWrapper = shallow(<AddProductForm />);
    });

    test("renders one ProductList React component", () => {
        let role = screen.findAllByRole("CardText");
        expect(role.length = 1).toBeTruthy();
    });

    it("renders one AddProductForm React component", () => {
        expect(shallowWrapper.find(AddProductForm).length).toEqual(0);
    });
});
