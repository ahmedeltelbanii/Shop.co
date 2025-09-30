import axios from 'axios';
import { useParams } from 'react-router-dom';
import React, { useEffect, useState } from 'react';
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb';
import FullProduct from '../../components/FullProduct/FullProduct';
import ProductReview from '../../components/ProductReview/ProductReview';

function ProductPage()
{
    // URL Parameters
    let params = useParams();

    // States
    let [product , setProduct] = useState({});

    // Get Product Function
    async function getProduct()
    {
        try
        {
            // Send Get Request To This API To Get Product
            let response = await axios.get(`https://dummyjson.com/products/${params.id}`);
            // Set Product State With Product Fetched From API
            setProduct(response.data)
        }
        catch(error)
        {
            console.log(error);
        }
    }

    // Execute This Function On Page Load
    useEffect(()=>{
        getProduct();
    },[])

    // Automatically Scroll Window To Top On Page Load
    useEffect(()=>{
        window.scrollTo(0,0);
    },[])    

    // JSX
    return (
        <>
            {/* Product Page */}
            <div className="product-page container pt-4 pb-5">
                {/* Breadcrumb */}
                <Breadcrumb />
                {/* Full Product */}
                <FullProduct product={product} />
                {/* Product Review */}
                <ProductReview reviews={product.reviews} />
            </div>
        </>
    )
}

export default ProductPage;
