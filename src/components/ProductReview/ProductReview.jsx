import './ProductReview.css';
import React from 'react';
import Sortby from '../Sortby/Sortby';
import Review from '../Review/Review';

function ProductReview(props)
{
    // JSX
    return (
        <>
            {/* Product Review */}
            <div className="product-review border-top pt-4">
                {/* Product Review Header */}
                <div className="product-review-header d-flex align-items-end mb-4">
                    {/* Product Review Title */}
                    <div className='me-auto d-flex flex-column flex-sm-row align-items-start align-items-sm-center column-gap-2'>
                        <h3 className='fw-bolder'>All Reviews</h3>
                        <span className='product-reviews-count' style={{color: 'var(--text)'}}>{`(${props.reviews?.length})`}</span>
                    </div>
                    {/* Product Review Sort */}
                    <Sortby
                        options={[
                            {
                                name: 'Latest',
                                sortBy: 'date',
                                order: 'desc'
                            },
                            {
                                name: 'Highest Rating',
                                sortBy: 'rating',
                                order: 'desc'
                            },
                            {
                                name: 'Lowest Rating',
                                sortBy: 'rating',
                                order: 'asc'
                            }
                        ]}
                    />
                    {/* Write A Review */}
                    <button className='write-review-btn py-3 border-0 rounded-pill ms-3'
                        style={{
                            color: 'var(--white)',
                            backgroundColor: 'var(--black)',
                            transition: '0.3s',
                            width: '170px'
                        }}
                    >
                        Write A Review
                    </button>
                </div>
                {/* Product Reviews */}
                <div className="product-reviews row row-gap-3">
                    {props.reviews?.map((review)=>{
                        return (
                            <div className='col-lg-6'>
                                <Review review={review} />
                            </div>
                        )
                    })}
                </div>
            </div>
        </>
    )
}

export default ProductReview;
