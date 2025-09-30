import React from 'react';
import Intro from '../../components/Intro/Intro';
import Collection from '../../components/Collection/Collection';

function HomePage(props)
{
    // JSX
    return (
        <>
            {/* Home Page */}
            <div className="home-page">
                {/* Intro */}
                <Intro />
                {/* Collections */}
                {props.collections.map((collection)=>{
                    return <Collection collection={collection}/>
                })}
            </div>
        </>
    )
}

export default HomePage;
