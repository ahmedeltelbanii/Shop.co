import React, { useEffect, useState } from 'react';
import { IoIosArrowDown } from "react-icons/io";
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';

function Sortby(props)
{
    // Navigate Function
    let navigate = useNavigate();

    // Location Data
    let location = useLocation();
    const pathName = location.pathname;

    // Query Parameters
    let [queryParameters] = useSearchParams();
    const searchQuery = queryParameters.get("q");

    // States
    let [sortOption , setSortOption] = useState("Sort Option");

    // Handle Sort Function
    function handleSort(e)
    {
        // Check If Location Path Name Is Search
        if(pathName === '/search')
        {
            // Navigate To This Path
            navigate(`?q=${searchQuery}&sortBy=${e.target.getAttribute("sortby")}&order=${e.target.getAttribute("order")}`);
        }
        else
        {
            // Navigate To This Path
            navigate(`?sortBy=${e.target.getAttribute("sortby")}&order=${e.target.getAttribute("order")}`);
        }
        // Set Sort Option State To Text Content Of Clicked Button
        setSortOption(e.target.textContent);
    }

    // Set Sort Option State TO "Sort Option" On Path Name Or Search Query Change
    useEffect(()=>{
        setSortOption("Sort Option");
    },[pathName,searchQuery])

    // JSX
    return (
        <>
            {/* Sort Dropdown */}
            <div className="sort-dropdown dropdown">
                {/* Sort Dropdown Button */}
                <button
                    data-bs-toggle='dropdown'
                    className='dropdown-btn border-0 bg-transparent fw-bolder'
                >
                    <span>{sortOption}</span> <IoIosArrowDown />
                </button>
                {/* Sort Options */}
                <div className="dropdown-menu dropdown-menu-end" style={{width: '180px'}}>
                    {props.options.map((option)=>{
                        return (
                            <div className="dropdown-item p-0">
                                <button
                                    className='bg-transparent border-0 w-100 py-2 px-3 text-start'
                                    sortby={option.sortBy}
                                    order={option.order}
                                    onClick={handleSort}
                                >
                                    {option.name}
                                </button>
                            </div>
                        )
                    })}
                </div>
            </div>
        </>
    )
}

export default Sortby;