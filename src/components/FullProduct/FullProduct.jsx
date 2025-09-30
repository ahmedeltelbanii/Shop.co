import './FullProduct.css';
import React, { useRef, useState } from 'react';
import { Rating } from '@mui/material';
import { FaMinus } from "react-icons/fa6";
import { FaPlus } from "react-icons/fa6";

function FullProduct(props)
{
    // States
    let [productQuantity , setProductQuantity] = useState(1);

    // Refs
    let thumbnailImage = useRef();

    // Decrement Product Quantity Function
    function decrementProductQuantity()
    {
        // Check If Product Quantity is Greater Than 1
        if(productQuantity > 1)
        {
            setProductQuantity(productQuantity - 1);
        }
    }

    // Increment Product Quantity Function
    function incrementProductQuantity()
    {
        setProductQuantity(productQuantity + 1);
    }

    // Handle Product Quantity Function
    function handleProductQuantity(e)
    {
        // Check If Value User Entered Is Greater Than Or Equal 1
        if(Number.parseInt(e.target.value) >= 1)
        {
            setProductQuantity(Number.parseInt(e.target.value));
        }
    }

    // Handle Image Function
    function handleImage(e)
    {
        // Change The Source Of Thumbnail Image To The Source Of Clicked Image
        thumbnailImage.current.src = e.target.src;
        // Add Active Class To Clicked Image
        e.target.classList.add('active');
        // Remove Active Class From Other Images
        for(let imageItem of e.target.parentElement.parentElement.children)
        {
            if(!(imageItem.isEqualNode(e.target.parentElement)))
            {
                imageItem.firstElementChild.classList.remove('active');
            }
        }
    }

    // JSX
    return (
        <>
            {/* Full Product */}
            <div className="full-product row row-gap-4 mb-5 h-50">
                {/* Product Images */}
                <div className="product-images col-lg-6 container">
                    <div className="row row-gap-4 flex-column-reverse flex-md-row">
                        {/* Images */}
                        <div className="images col-md-2 container">
                            <div className="row row-gap-3">
                                {props.product.images?.map((image)=>{
                                    return (
                                        <div className='col-3 col-md-12'>
                                            <img src={image} alt="image" className='border w-100 rounded-4' style={{cursor: 'pointer'}} onClick={handleImage}/>
                                        </div>
                                    )
                                })}
                            </div>
                        </div>
                        {/* Thumbnail */}
                        <div className="thumbnail col-md-10">
                            <img ref={thumbnailImage} src={props.product.thumbnail} alt="thumbnail" className='border w-100 h-100 rounded-4'/>
                        </div>
                    </div>
                </div>
                {/* Product Info */}
                <div className='product-info col-lg-6 d-flex flex-column justify-content-between'>
                    {/* Product Details */}
                    <div className="product-details fw-bolder">
                        {/* Product Title */}
                        <h1 className="product-title" style={{color: 'var(--black)',fontFamily: 'integralcf'}}>
                            {props.product.title}
                        </h1>
                        {/* Product Rating */}
                        <div className="product-rating d-flex align-items-center column-gap-1">
                            {props.product.rating&&
                            <Rating className='fs-3' value={props.product.rating} precision={0.5} readOnly/>
                            }
                            <div className='rate-value'>{`${props.product.rating}/5`}</div>
                        </div>
                        {/* Product Pricing */}
                        <div className="product-pricing d-flex align-items-center column-gap-2 my-2">
                            <div className="price-value fs-2">{`$${props.product.price}`}</div>
                            <div className="discount-value py-1 px-3 rounded-pill"
                                style={{
                                    color: 'var(--discount-text)',
                                    backgroundColor: 'var(--discount-background)',
                                    fontSize: '14px'
                                }}
                            >
                                {`-${props.product.discountPercentage}%`}
                            </div>
                        </div>
                        {/* Product Description */}
                        <div className="product-description fw-normal mb-4" style={{color: 'var(--text)'}}>
                            {props.product.description}
                        </div>
                    </div>
                    {/* Product Actions */}
                    <div className="product-actions d-flex column-gap-3">
                        {/* Product Quantity */}
                        <div className='product-quantity input-group flex-nowrap' style={{width: '170px'}}>
                            {/* Decrement Quantity Button */}
                            <button
                                className='input-group-text rounded-start-pill border-0'
                                style={{backgroundColor: 'var(--main)'}}
                                onClick={decrementProductQuantity}
                            >
                                <FaMinus className='fs-4'/>
                            </button>
                            {/* Quantity Input Field */}
                            <input
                                type="number"
                                id='product-quantity'
                                value={productQuantity}
                                onChange={handleProductQuantity}
                                className='form-control border-0 shadow-none text-center'
                                style={{backgroundColor: 'var(--main)'}}
                            />
                            {/* Increment Quantity Button */}
                            <button
                                className='input-group-text rounded-end-pill border-0'
                                style={{backgroundColor: 'var(--main)'}}
                                onClick={incrementProductQuantity}
                            >
                                <FaPlus className='fs-4'/>
                            </button>
                        </div>
                        {/* Add To Cart Button */}
                        <button className='add-to-cart-btn w-75 py-3 border-0 rounded-pill'
                            style={{
                                color: 'var(--white)',
                                backgroundColor: 'var(--black)',
                                transition: '0.3s',
                            }}
                        >
                            Add To Cart
                        </button>
                    </div>
                </div>
            </div>
        </>
    )
}

export default FullProduct;