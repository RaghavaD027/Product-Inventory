import React from 'react';
import { Formik, Field, Form, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import UserApi from '../data/UserApi'
import UserActions from '../actions/UserActions';
import { withRouter } from 'react-router-dom'
import Button from 'react-bootstrap/Button'

class SignInForm extends React.Component {

    render() {
        return (
            <Formik
                initialValues={{
                    userId: '',
                    password: ''
                }}
                validationSchema={Yup.object().shape({
                    userId: Yup.string()
                        .email('User Id is invalid')
                        .required('User Id is required'),
                    password: Yup.string()
                        .min(6, 'Password must be at least 6 characters')
                        .required('Password is required')
                })}
                onSubmit={fields => {
                    window.onbeforeunload = null
                    UserApi.getUser(fields.userId, fields.password, user => {

                        if (user != undefined) {
                            alert("SignIn Successfully! Please Click to continue")
                            UserActions.signinUser(fields.userId)
                            this.props.history.push('/viewProducts')

                        } else {
                            alert("undefined user!")
                        }
                    })
                }}
                render={({ errors, status, touched }) => (
                    //   window.onbeforeunload = dirty ? e => e : null;

                    <Form>
                        <div className="form-group">
                            <label htmlFor="userId">User ID</label>
                            <Field name="userId" type="text" className={'form-control' + (errors.userId && touched.userId ? ' is-invalid' : '')} />
                            <ErrorMessage name="userId" component="div" className="invalid-feedback" />
                        </div>
                        <div className="form-group">
                            <label htmlFor="password">Password</label>
                            <Field name="password" type="password" className={'form-control' + (errors.password && touched.password ? ' is-invalid' : '')} />
                            <ErrorMessage name="password" component="div" className="invalid-feedback" />
                        </div>
                        <div className="form-group">
                            <button type="submit" className="btn btn-primary mr-2">Sign In</button>
                            <Button variant="primary" href="/register">Register</Button>&nbsp;
                            <button type="reset" className="btn btn-info">Reset</button>
                        </div>
                    </Form>
                )
                }
            />
        )

    }
}

export default withRouter(SignInForm) 