import React, { useState, useEffect } from 'react';
import emailjs from 'emailjs-com';
import './Contact.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faEnvelope, faPhone, faClipboardList } from '@fortawesome/free-solid-svg-icons';

const Contact = () => {
    const [showSuccessMessage, setShowSuccessMessage] = useState(false);
    const [showFailureMessage, setShowFailureMessage] = useState(false);
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        message: ''
    });

    useEffect(() => {
        emailjs.init("wzq9OLhxXoxx5a4DJ");
    }, []);

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        const data = {
            from_name: `${formData.firstName} ${formData.lastName}`,
            from_email: formData.email,
            message: formData.message,
            phone: formData.phone
        };

        emailjs.send("service_6ddgswp", "template_elkcfnx", data)
            .then(() => {
                setShowSuccessMessage(true);
                setShowFailureMessage(false);
                setFormData({
                    firstName: '',
                    lastName: '',
                    email: '',
                    phone: '',
                    message: ''
                });
            })
            .catch(() => {
                setShowSuccessMessage(false);
                setShowFailureMessage(true);
            });
    };

    return (
        <main className="contact-container container-fluid" role="main">
            <header className="contact-header text-center">
                <h1>Contact Me</h1>
            </header>

            {showSuccessMessage && (
                <section aria-live="polite" className="alert alert-success text-center">
                    Your response has been submitted successfully!
                </section>
            )}

            {showFailureMessage && (
                <section aria-live="assertive" className="alert alert-danger text-center">
                    Submission failed. Please try again later.
                </section>
            )}

            <section className="row contact-box mt-5">
                <p className="contact-subtext text-center" aria-label="Contact message prompt">
                    <strong>If you have any questions or want to get in touch, feel free to reach out to me:</strong>
                </p>

                <div className="col-lg-8 col-md-10 mx-auto">
                    <h2 className="requirement-heading text-center">Tell Me About Your Requirement</h2>

                    <form onSubmit={handleSubmit} className="mt-4" aria-label="Contact form">
                        <div className="row mb-3">
                            <div className="col-md-6 mb-3">
                                <label htmlFor="user-first-name" className="form-label">First Name</label>
                                <div className="input-container">
                                    <FontAwesomeIcon icon={faUser} className="input-icon" aria-label="First Name Icon" />
                                    <input
                                        name="firstName"
                                        id="user-first-name"
                                        className="form-control"
                                        type="text"
                                        placeholder="Your first name"
                                        value={formData.firstName}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="col-md-6 mb-3">
                                <label htmlFor="user-last-name" className="form-label">Last Name</label>
                                <div className="input-container">
                                    <FontAwesomeIcon icon={faUser} className="input-icon" aria-label="Last Name Icon" />
                                    <input
                                        name="lastName"
                                        id="user-last-name"
                                        className="form-control"
                                        type="text"
                                        placeholder="Your last name"
                                        value={formData.lastName}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="row mb-3">
                            <div className="col-md-6 mb-3">
                                <label htmlFor="user-email" className="form-label">Email Address</label>
                                <div className="input-container">
                                    <FontAwesomeIcon icon={faEnvelope} className="input-icon" aria-label="Email Icon" />
                                    <input
                                        name="email"
                                        id="user-email"
                                        className="form-control"
                                        type="email"
                                        placeholder="example@domain.com"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="col-md-6 mb-3">
                                <label htmlFor="user-phone" className="form-label">Phone Number</label>
                                <div className="input-container">
                                    <FontAwesomeIcon icon={faPhone} className="input-icon" aria-label="Phone Icon" />
                                    <input
                                        name="phone"
                                        id="user-phone"
                                        className="form-control"
                                        type="tel"
                                        placeholder="e.g. +91-9876543210"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="mb-3">
                            <label htmlFor="user-message" className="form-label">Message</label>
                            <div className="input-container">
                                <FontAwesomeIcon icon={faClipboardList} className="input-icon message-icon" aria-label="Message Icon" />
                                <textarea
                                    name="message"
                                    id="user-message"
                                    className="form-control"
                                    placeholder="Type your message here..."
                                    value={formData.message}
                                    onChange={handleChange}
                                    rows="5"
                                    required
                                />
                            </div>
                        </div>

                        <button type="submit" className="btn btn-primary" aria-label="Submit Contact Form">
                            Send Message
                        </button>
                    </form>
                </div>
            </section>

            <footer className="text-center mt-5">
                <h4 className="rights">© Pavan Karthik Udayagiri. All rights reserved.</h4>
            </footer>
        </main>
    );
};

export default Contact;
