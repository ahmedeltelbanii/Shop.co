import './Breadcrumb.css';
import React from 'react';
import { NavLink } from 'react-router-dom';

function Breadcrumb()
{
    // JSX
    return (
        <>
            {/* Breadcrumb */}
            <ul className='breadcrumb mb-4'>
                <li className='breadcrumb-item'><NavLink to="/home">Link1</NavLink></li>
                <li className='breadcrumb-item'><NavLink to="/about">Link2</NavLink></li>
                <li className='breadcrumb-item'><NavLink to="/contact">Link3</NavLink></li>
            </ul>
        </>
    )
}

export default Breadcrumb;