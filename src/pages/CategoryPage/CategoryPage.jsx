import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useLocation, useParams, useSearchParams } from 'react-router-dom';
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb';
import Filter from '../../components/Filter/Filter';
import Category from '../../components/Category/Category';

function CategoryPage()
{
    // States
    let [category , setCategory] = useState({});

    // Location Data
    let location = useLocation();
    const pathName = location.pathname;

    // Path Parameters
    let pathParameters = useParams();
    const categorySlug = pathParameters.categorySlug;

    // Query Parameters
    let [queryParameters] = useSearchParams();
    const searchQuery = queryParameters.get("q");
    const sortBy = queryParameters.get("sortBy");
    const order = queryParameters.get("order");

    // Get Category Function
    async function getCategory()
    {
        try
        {
            // Send Get Request To This API To Get All Categories
            let response = await axios.get('https://dummyjson.com/products/categories');
            // Iterate Over Categories And Return The Categeorie With The Same Slug
            setCategory(response.data.find((category)=>{
                return category.slug === categorySlug
            }))
        }
        catch(error)
        {
            console.log(error);
        }
    }

    // Get Search Function
    function getSearch()
    {
        setCategory({
            name: "Search Results",
            url: `https://dummyjson.com/products/search?q=${searchQuery}`
        })
    }

    // Get Sort Function
    function getSort()
    {
        // Check If Location Path Name Is Search
        if(pathName === '/search')
        {
            setCategory({
                name: 'Search Results',
                url: `https://dummyjson.com/products/search?q=${searchQuery}&sortBy=${sortBy}&order=${order}`
            })
        }
        else
        {
            setCategory({
                ...category,
                url: `https://dummyjson.com/products/category/${categorySlug}?sortBy=${sortBy}&order=${order}`
            })
        }
    }

    // Execute Get Category Function On Change Of Location Path Name
    useEffect(()=>{
        // Check If Location Path Name Is Not Search
        if(pathName !== '/search')
        {
            getCategory();
        }
    },[pathName])

    // Execute Get Search Function On Change Of Search Query
    useEffect(()=>{
        // Check If Location Path Name Is Search
        if(pathName === '/search')
        {
            getSearch();
        }
    },[searchQuery])

    // Execute Get Sort Function On Change Of SortBy And Order
    useEffect(()=>{
        // Check If SortBy And Order Are Exists
        if(sortBy && order)
        {
            getSort();
        }
    },[sortBy,order])

    // Automatically Scroll Window To Top On Page Load
    useEffect(()=>{
        window.scrollTo(0,0);
    },[])

    // JSX
    return (
        <>
            {/* Category Page */}
            <div className="category-page container pt-4 pb-5">
                {/* Breadcrumb */}
                <Breadcrumb />
                {/* Filter & Category */}
                <div className="row row-gap-4">
                    <Filter />
                    <Category category={category}/>
                </div>
            </div>
        </>
    )
}

export default CategoryPage;
