import { render, screen } from '@testing-library/react';
import React from 'react';
import { mount, shallow } from 'enzyme';
import RegistrationForm from './registrationForm';
import '@testing-library/jest-dom'
describe('Registration Page Snapshot', () => {

    let mountWrapper;
    beforeEach(() => {
        mountWrapper = mount(<RegistrationForm />);

    });

    test('renders correctly', () => {
        expect(mountWrapper).toMatchSnapshot()
    })
});

describe("should have few fields Page", () => {

    test('should have FirstName field', () => {
        render(<RegistrationForm />);
        const firstName = screen.getByText("First Name");
        expect(firstName.innerHTML).toEqual("First Name");
    });

    test('should have Mobile Number field', () => {
        render(<RegistrationForm />);
        const Mobile = screen.getByText("Mobile Number");
        expect(Mobile.innerHTML).toEqual("Mobile Number");
    })

    test('should have Location field', () => {
        render(<RegistrationForm />);
        const Location = screen.getByText("Location");
        expect(Location.innerHTML).toEqual("Location");
    })

    test('should have Submit button', () => {
        render(<RegistrationForm />);
        const Register = screen.getByText("Register");
        expect(Register.innerHTML).toEqual("Register");
    })

})