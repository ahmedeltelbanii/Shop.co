import './MiniProduct.css';
import React, { useEffect } from 'react';
import Rating from '@mui/material/Rating';
import { LuShoppingCart } from "react-icons/lu";
import { GrFavorite } from "react-icons/gr";
import { Link } from 'react-router-dom';

function MiniProduct(props)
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

    // JSX
    return (
        <>
            {/* Mini Product */}
            <Link
                to={`/${props.product.category}/${props.product.id}`}
                className="mini-product card position-relative h-100 text-decoration-none"
            >
                {/* Product Image */}
                <img className='product-img card-img-top' src={props.product.thumbnail} alt="thumbnail"/>
                {/* Product Details */}
                <div className='product-details fw-bolder' style={{padding: '10px'}}>
                    {/* Product Title */}
                    <h5 className='product-title fw-bolder'>{props.product.title}</h5>
                    {/* Product Rating */}
                    <div className="product-rating d-flex column-gap-1 mb-2">
                        <Rating value={props.product.rating} precision={0.5} readOnly/>
                        <span>{`${props.product.rating}/5`}</span>
                    </div>
                    {/* Product Pricing */}
                    <div className='product-pricing d-flex align-items-center column-gap-2'>
                        <div className='price-value fs-5'>{`$${props.product.price}`}</div>
                        <div className='discount-value py-1 px-3 rounded-pill'
                            style={{
                                color: 'var(--discount-text)',
                                backgroundColor: 'var(--discount-background)',
                                fontSize: '14px'
                            }}
                        >
                            {`-${props.product.discountPercentage}%`}
                        </div>
                    </div>
                </div>
                {/* Product Actions */}
                <div className='product-actions position-absolute d-flex flex-column' style={{top: '5px',right: '6px',rowGap: '5px'}}>
                    {/* Add To Wishlist Action */}
                    <button
                        className='action border border-2'
                        title='Add To Wishlist'
                        data-bs-toggle='tooltip'
                        data-bs-placement='right'
                    >
                        <GrFavorite className='fs-5'/>
                    </button>
                    {/* Add To Cart Action */}
                    <button
                        className='action border border-2'
                        title='Add To Cart'
                        data-bs-toggle='tooltip'
                        data-bs-placement='right'
                    >
                        <LuShoppingCart className='fs-5'/>
                    </button>
                </div>
            </Link>
        </>
    )
}

export default MiniProduct;
