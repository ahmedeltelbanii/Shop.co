import axios from 'axios';
import React, { useEffect, useState } from 'react';
import Sortby from '../Sortby/Sortby';
import MiniProduct from '../MiniProduct/MiniProduct';

function Category(props)
{
    // States
    let [products , setProducts] = useState([]);
    let [productsCount , setProductsCount] = useState(0);

    // Get Products Function
    async function getProducts()
    {
        // Check If URL Of Category Is Loaded And Exists
        if(props.category.url)
        {
            try
            {
                // Send Get Request To This API To Get All Products
                let response = await axios.get(`${props.category.url}`);
                // Set Products State With Products Fetched From API
                setProducts(response.data.products);
                // Set productsCount State With productsCount Fetched From API
                setProductsCount(response.data.total);
            }
            catch(error)
            {
                console.log(error);
            }
        }
    }

    // Execute This Function On props.category Change To Ensure That Props Is Fully Loaded
    useEffect(()=>{
        getProducts();
    },[props.category])

    // JSX
    return (
        <>
            {/* Category */}
            <div className="category ps-3 col-lg-9 container">
                {/* Category Header */}
                <div className="category-header d-flex justify-content-between align-items-end mb-3">
                    {/* Category Title */}
                    <div className="category-title d-flex align-items-center column-gap-2">
                        {/* Category Name */}
                        <h2 className='fw-bolder m-0'>{props.category.name}</h2>
                        {/* Products Count */}
                        <span className='products-count fs-5' style={{color: 'var(--text)'}}>{`(${productsCount})`}</span>
                    </div>
                    {/* Sort */}
                    <div className="sort d-flex">
                        <span style={{color: 'var(--text)'}}>Sort by:</span>
                        <Sortby
                            options={[
                                {
                                    name: 'Price: High To Low',
                                    sortBy: 'price',
                                    order: 'desc'
                                },
                                {
                                    name: 'Price: Low To High',
                                    sortBy: 'price',
                                    order: 'asc'
                                },
                                {
                                    name: 'Best Rated',
                                    sortBy: 'rating',
                                    order: 'desc'
                                }
                            ]}
                        />
                    </div>
                </div>
                {/* Category Products */}
                <div className="category-products row row-gap-4">
                    {products?.map((product)=>{
                        return (
                            <div className='col-sm-6 col-xl-4'>
                                <MiniProduct product={product}/>
                            </div>
                        )
                    })}
                </div>
            </div>
        </>
    )
}

export default Category;
