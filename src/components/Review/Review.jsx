import React from 'react';
import { Rating } from '@mui/material';
import { FaCircleCheck } from "react-icons/fa6";

function Review(props)
{
    return (
        <>
            {/* Review */}
            <div className="review p-4 border rounded-4">
                {/* Review Rating */}
                <div className="review-rating">
                    <Rating className='fs-3 mb-3' value={props.review.rating} precision={0.5} readOnly/>
                </div>
                {/* Reviewer Name */}
                <h4 className='reviewer-name fw-bolder d-flex align-items-center column-gap-2'>
                    {props.review.reviewerName} <FaCircleCheck color='green'/>
                </h4>
                {/* Review Comment */}
                <p className='review-comment' style={{color: 'var(--text)'}}>
                    {props.review.comment}
                </p>
                {/* Review Date */}
                <h6 className='review-date fw-bolder' style={{color: 'var(--text)'}}>
                    {`Posted On ${new Date(props.review.date).toLocaleString('default', { month: 'long' })} ${new Date(props.review.date).getDate()},${new Date(props.review.date).getFullYear()}`}
                </h6>
            </div>
        </>
    )
}

export default Review;
