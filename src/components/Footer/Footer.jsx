import './Footer.css';
import React from 'react';
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaTiktok } from "react-icons/fa";
import { FaRegCopyright } from "react-icons/fa";
import visa from '../../assets/images/Visa.png';
import patreon from '../../assets/images/Patreon.png';
import paypal from '../../assets/images/PayPal.png';
import applepay from '../../assets/images/ApplePay.png';
import googlepay from '../../assets/images/GooglePay.png';
import { Link } from 'react-router-dom';

function Footer()
{
    // JSX
    return (
        <>
            {/* Footer */}
            <div className='my-footer' style={{backgroundColor: 'var(--main)'}}>
                <div className='my-footer-container container py-5'>
                    <div className='row row-gap-4 mb-4'>
                        {/* Brand */}
                        <div className='my-brand col-lg-4'>
                            <h2>
                                <Link
                                    to="/"
                                    className='text-decoration-none'
                                    style={{fontFamily: 'integralcf',color: 'var(--black)'}}
                                >
                                    shop.co
                                </Link>
                            </h2>
                            <p className='my-3' style={{color: 'var(--text)'}}>
                                We have fashion that suits your style and which you’re proud to wear. From women to men.
                            </p>
                            {/* Social Media Links */}
                            <ul className='my-social list-unstyled p-0 d-flex column-gap-2'>
                                <li><a href="#"><FaFacebookF /></a></li>
                                <li><a href="#"><FaInstagram /></a></li>
                                <li><a href="#"><FaXTwitter /></a></li>
                                <li><a href="#"><FaTiktok /></a></li>
                            </ul>
                        </div>
                        {/* Company */}
                        <div className='section col-6 col-md-4 col-lg-2'>
                            <h6 className='text-uppercase fw-bolder mb-3'>company</h6>
                            {/* Company Links */}
                            <ul className='section-links list-unstyled p-0'>
                                <li className='py-1'><a href="#">About</a></li>
                                <li className='py-1'><a href="#">Features</a></li>
                                <li className='py-1'><a href="#">Works</a></li>
                                <li className='py-1'><a href="#">Carrer</a></li>
                            </ul>
                        </div>
                        {/* Help */}
                        <div className='section col-6 col-md-4 col-lg-2'>
                            <h6 className='text-uppercase fw-bolder mb-3'>help</h6>
                            {/* Help Links */}
                            <ul className='section-links list-unstyled p-0'>
                                <li className='py-1'><a href="#">Customer Support</a></li>
                                <li className='py-1'><a href="#">Delivery Details</a></li>
                                <li className='py-1'><a href="#">Terms & Conditions</a></li>
                                <li className='py-1'><a href="#">Privacy Policy</a></li>
                            </ul>
                        </div>
                        {/* FAQ */}
                        <div className='section col-6 col-md-4 col-lg-2'>
                            <h6 className='text-uppercase fw-bolder mb-3'>faq</h6>
                            {/* FAQ Links */}
                            <ul className='section-links list-unstyled p-0'>
                                <li className='py-1'><a href="#">Account</a></li>
                                <li className='py-1'><a href="#">Manage Deliveries</a></li>
                                <li className='py-1'><a href="#">Orders</a></li>
                                <li className='py-1'><a href="#">Payments</a></li>
                            </ul>
                        </div>
                    </div>
                    {/* Copyright */}
                    <div className='copyright d-flex flex-column flex-md-row align-items-center justify-content-between border-top border-2 pt-4'>
                        <p style={{color: 'var(--text)'}}>shop.co <FaRegCopyright /> 2000-2025, All rights reserved</p>
                        {/* Payments */}
                        <ul className='payments d-flex list-unstyled p-0 m-0'>
                            <li><img src={visa} alt="visa" /></li>
                            <li><img src={patreon} alt="patreon" /></li>
                            <li><img src={paypal} alt="paypal" /></li>
                            <li><img src={applepay} alt="applepay" /></li>
                            <li><img src={googlepay} alt="googlepay" /></li>
                        </ul>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Footer;
