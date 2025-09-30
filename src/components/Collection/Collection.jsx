import './Collection.css';
import 'swiper/css';
import 'swiper/css/navigation';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation , Autoplay } from 'swiper/modules';
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import MiniProduct from '../MiniProduct/MiniProduct';
import { Link } from 'react-router-dom';

function Collection(props)
{
    // States
    let [products , setProducts] = useState([]);

    // Get Products Function
    async function getProducts()
    {
        try
        {
            // Send Get Request To This API To Get Products
            let response = await axios.get(`https://dummyjson.com/products/category/${props.collection.slug}`);
            // Set Products State With Products Fetched From API
            setProducts(response.data.products)
        }
        catch(error)
        {
            console.log(error);
        }
    }

    // Execute This Function On Page Load
    useEffect(()=>{
        getProducts();
    },[])

    // JSX
    return (
        <>
            {/* Collection */}
            <div className='collection'>
                <div className='collection-container container py-5'>
                    <div className='d-flex flex-column align-items-center'>
                        {/* Collection Name */}
                        <h1 className='collection-name' style={{color: 'var(--black)',fontFamily: 'integralcf'}}>
                            {props.collection.name}
                        </h1>
                        {/* Collection Products */}
                        <Swiper
                            className='my-5'
                            style={{width: '100%'}}
                            modules={[Navigation , Autoplay]}
                            navigation
                            slidesPerView={4}
                            slidesPerGroup={4}
                            breakpoints={{
                                1280: {
                                    slidesPerView: 4,
                                    slidesPerGroup:4
                                },
                                1024: {
                                    slidesPerView: 3,
                                    slidesPerGroup: 3
                                },
                                768: {
                                    slidesPerView: 2,
                                    slidesPerGroup: 2
                                },
                                0: {
                                    slidesPerView: 1,
                                    slidesPerGroup: 1
                                },
                            }}
                            spaceBetween={20}
                            autoplay={{
                                delay: 3000,
                                pauseOnMouseEnter: true,
                            }}
                            speed={1500}
                        >
                            {products.map((product)=>{
                                
                                return <SwiperSlide><MiniProduct product={product} /></SwiperSlide>
                            })}
                        </Swiper>
                        {/* Collection View All Products */}
                        <Link
                            to={`/${props.collection.slug}`}
                            className='collection-view text-decoration-none d-inline-block text-center p-3 border border-2 rounded-pill'
                        >
                            View All
                        </Link>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Collection;
