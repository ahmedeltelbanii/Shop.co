import './Navbar.css';
import React, { useEffect, useRef } from 'react';
import { IoIosSearch } from "react-icons/io";
import { GrFavorite } from "react-icons/gr";
import { LuShoppingCart } from "react-icons/lu";
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { IoIosArrowDown } from "react-icons/io";
import { IoMdMenu } from "react-icons/io";
import { IoClose } from "react-icons/io5";

function Navbar(props)
{
    // Toottip
    useEffect(()=>{
        // Select all elements with tooltips
        const tooltipElements = document.querySelectorAll('[data-bs-toggle="tooltip"]');
        // Initialize Bootstrap tooltips for all elements
        const tooltips = [...tooltipElements].map(el => new bootstrap.Tooltip(el));
        // Add mouseleave event listener to hide tooltips
        tooltipElements.forEach(el => {
            el.addEventListener('click', () => {
                const tooltipInstance = bootstrap.Tooltip.getInstance(el);
                if (tooltipInstance) {
                    tooltipInstance.hide();
                }
            });
        });
    },[]);

    // Refs
    let closeSidebarRef = useRef();

    // Location Data
    let location = useLocation();

    // Navigate Method
    let navigate = useNavigate();

    // Handle Search Function
    function handleSearch(e)
    {
        // Check If Search Input Field Is Not Empty
        if(e.target.nextElementSibling.value !== '')
        {
            // Navigate To This Path
            navigate(`/search?q=${e.target.nextElementSibling.value}`);
        }
    }

    // Close Sidebar On Location Change
    useEffect(()=>{
        // Automatically Click On Sidebar Close Button
        closeSidebarRef.current.click();
    },[location])

    // JSX
    return (
        <>
            {/* Navbar */}
            <div className='my-navbar' style={{backgroundColor: 'var(--white)'}}>
                <div className="my-navbar-container container py-3 d-flex align-items-center border-bottom">
                    {/* Sidebar Button */}
                    <button
                        className='bg-transparent border-0 d-lg-none p-0 me-2'
                        data-bs-toggle='offcanvas'
                        data-bs-target='#sidebar'
                    >
                        <IoMdMenu className='fs-1'/>
                    </button>
                    {/* Brand */}
                    <h2 className='my-brand'>
                        <Link
                            to="/"
                            className='align-middle text-decoration-none'
                            style={{
                                fontFamily: 'integralcf',
                                color: 'var(--black)'
                            }}
                        >
                            shop.co
                        </Link>
                    </h2>
                    {/* Links */}
                    <ul className='my-links d-none d-lg-flex list-unstyled p-0 m-0 mx-4'>
                        <li className='dropdown'>
                            <button
                                className='link border-0'
                                data-bs-toggle='dropdown'
                            >
                                Products <IoIosArrowDown />
                            </button>
                            <div className='dropdown-menu p-3 rounded-0'>
                                <div className='my-categories d-flex' style={{width: 'max-content',columnGap: '50px'}}>
                                    <ul className='categorie list-unstyled p-0'>
                                        <h6 className='fw-bolder'>Men's Fashion</h6>
                                        {props.categories.mensFashionCategories.map((categorie,index)=>{
                                            return <li key={index} ><Link to={`/${categorie.slug}`}>{categorie.name}</Link></li>
                                        })}
                                    </ul>
                                    <ul className='categorie list-unstyled p-0'>
                                        <h6 className='fw-bolder'>Women's Fashion</h6>
                                        {props.categories.womensFashionCategories.map((categorie,index)=>{
                                            return <li key={index}><Link to={`/${categorie.slug}`}>{categorie.name}</Link></li>
                                        })}
                                    </ul>
                                </div>
                            </div>
                        </li>
                        <li>
                            <NavLink to="/about" className={'link'}>About</NavLink>
                        </li>
                        <li>
                            <NavLink to="/contact" className={'link'}>Contact Us</NavLink>
                        </li>
                    </ul>
                    {/* Search */}
                    <div className='my-search input-group me-2 d-none d-lg-flex' style={{height: '48px'}}>
                        <button
                            className='input-group-text rounded-start-pill border-0'
                            style={{backgroundColor: 'var(--main)'}}
                            onClick={handleSearch}
                        >
                            <IoIosSearch className='fs-4' style={{pointerEvents: 'none'}}/>
                        </button>
                        <input
                            type="search"
                            id='search'
                            placeholder='Search for products'
                            className='form-control rounded-end-pill border-0 shadow-none'
                            style={{backgroundColor: 'var(--main)'}}
                        />
                    </div>
                    {/* Cart & Wishlist */}
                    <ul className='my-products d-flex list-unstyled p-0 m-0 ms-auto'>
                        <li>
                            <a href="#" title='Wishlist' data-bs-toggle='tooltip' data-bs-placement='bottom'>
                                <GrFavorite className='fs-4'/>
                            </a>
                        </li>
                        <li>
                            <a href="#" title='Cart' data-bs-toggle='tooltip' data-bs-placement='bottom'>
                                <LuShoppingCart className='fs-4'/>
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
            {/* Sidebar */}
            <div className='offcanvas offcanvas-start d-lg-none' id='sidebar'>
                <div className="offcanvas-body">
                    {/* Search */}
                    <div className='my-search input-group mb-4' style={{height: '48px'}}>
                        <button
                            className='input-group-text rounded-start-pill border-0'
                            style={{backgroundColor: 'var(--main)'}}
                            onClick={handleSearch}
                        >
                            <IoIosSearch className='fs-4' style={{pointerEvents: 'none'}}/>
                        </button>
                        <input
                            type="search"
                            id='search'
                            placeholder='Search for products'
                            className='form-control rounded-end-pill border-0 shadow-none'
                            style={{backgroundColor: 'var(--main)'}}
                        />
                    </div>
                    {/* Links */}
                    <ul className='my-links list-unstyled p-0 m-0'>
                        <div className="accordion">
                            <li className='accordion-item border-0'>
                                <button
                                    className='link border-0 w-100 text-start'
                                    data-bs-toggle='collapse'
                                    data-bs-target='#collapseOne'
                                >
                                    Products <IoIosArrowDown />
                                </button>
                                <div className="accordion-collapse collapse" id="collapseOne">
                                    <div className="accordion-body">
                                        <div className='my-categories d-flex flex-column row-gap-4'>
                                            <ul className='categorie list-unstyled p-0'>
                                                <h6 className='fw-bolder'>Men's Fashion</h6>
                                                {props.categories.mensFashionCategories.map((categorie,index)=>{
                                                    return <li key={index} ><Link to={`/${categorie.slug}`}>{categorie.name}</Link></li>
                                                })}
                                            </ul>
                                            <ul className='categorie list-unstyled p-0'>
                                                <h6 className='fw-bolder'>Women's Fashion</h6>
                                                {props.categories.womensFashionCategories.map((categorie,index)=>{
                                                    return <li key={index}><Link to={`/${categorie.slug}`}>{categorie.name}</Link></li>
                                                })}
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </li>
                        </div>
                        <li>
                            <NavLink to="/about" className={'link'}>About</NavLink>
                        </li>
                        <li>
                            <NavLink to="/contact" className={'link'}>Contact Us</NavLink>
                        </li>
                    </ul>
                    {/* Close Sidebar Button */}
                    <button
                        ref={closeSidebarRef}
                        className='bg-transparent border-0 position-absolute'
                        style={{right: '0', bottom: '0'}}
                        data-bs-dismiss='offcanvas'
                    >
                        <IoClose className='fs-1'/>
                    </button>
                </div>
            </div>
        </>
    )
}

export default Navbar;
