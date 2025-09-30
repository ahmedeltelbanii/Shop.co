import './Filter.css';
import React from 'react';
import InputSlider from '../InputSlider/InputSlider';
import { RiSoundModuleLine } from "react-icons/ri";

function Filter()
{
    // Constants
    const colors = ['blue','green','red','orange','white','black','purple'];
    const sizes = ['x-small','small','medium','large','x-large'];

    // JSX
    return (
        <>
            {/* Filter */}
            <div className="filter py-3 px-4 border rounded-4 col-lg-3" style={{height: 'max-content'}}>
                {/* Filter Header */}
                <div className='filter-header d-flex justify-content-between align-items-center pb-3 border-bottom'>
                    <div className='fw-bolder fs-4'>Filters</div>
                    <div><RiSoundModuleLine className='fs-4' style={{color: "var(--text)"}}/></div>
                </div>
                {/* Filters */}
                <div className="filters accordion mb-5">
                    {/* Price Filter */}
                    <div className="accordion-item border-0">
                        <button
                            className='accordion-button collapsed bg-transparent px-0 fw-bolder fs-5 shadow-none'
                            style={{color: 'var(--black)'}}
                            data-bs-toggle='collapse'
                            data-bs-target='#priceCollpase'
                        >
                            Price
                        </button>
                        <div className="accordion-collapse collapse" id='priceCollpase'>
                            <div className="accordion-body px-0">
                                <InputSlider />
                            </div>
                        </div>
                    </div>
                    {/* Color Filter */}
                    <div className="accordion-item border-0">
                        <button
                            className='accordion-button collapsed bg-transparent px-0 fw-bolder fs-5 shadow-none'
                            style={{color: 'var(--black)'}}
                            data-bs-toggle='collapse'
                            data-bs-target='#colorCollpase'
                        >
                            Color
                        </button>
                        <div className="accordion-collapse collapse" id='colorCollpase'>
                            <div className="accordion-body px-0">
                                <div className='container-fluid'>
                                    <div className="row column-gap-2 row-gap-3">
                                        {colors.map((color)=>{
                                            return (
                                                <input 
                                                    type='checkbox'
                                                    name={color}
                                                    id={color}
                                                    className='form-check-input rounded-circle m-0'
                                                    style={{
                                                        width: "37px",
                                                        height: "37px",
                                                        cursor: 'pointer',
                                                        backgroundColor: color
                                                    }}
                                                />
                                            )
                                        })}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Size Filter */}
                    <div className="accordion-item border-0">
                        <button
                            className='accordion-button collapsed bg-transparent px-0 fw-bolder fs-5 shadow-none'
                            style={{color: 'var(--black)'}}
                            data-bs-toggle='collapse'
                            data-bs-target='#sizeCollpase'
                        >
                            Size
                        </button>
                        <div className="accordion-collapse collapse" id='sizeCollpase'>
                            <div className="accordion-body px-0 d-flex flex-column row-gap-3">
                                {sizes.map((size)=>{
                                    return (
                                        <div className="d-flex align-items-center">
                                            <input
                                                type="checkbox"
                                                name={size}
                                                id={size}
                                                className='form-check-input border-3 m-0'
                                                style={{width: "20px" , height: "20px" , cursor: 'pointer'}}
                                            />
                                            <label
                                                htmlFor={size}
                                                className='form-check-label ms-2 w-100 fs-5 text-capitalize'
                                                style={{cursor: 'pointer'}}
                                            >
                                                {size}
                                            </label>
                                        </div>
                                    )
                                })}
                            </div>
                        </div>
                    </div>
                </div>
                {/* Apply Filter */}
                <button
                    className='filter-btn w-100 py-3 border-0 rounded-pill'
                    style={{
                        color: 'var(--white)',
                        backgroundColor: 'var(--black)',
                        transition: '0.3s'
                    }}
                >
                    Apply Filter
                </button>
            </div>
        </>
    )
}

export default Filter;
