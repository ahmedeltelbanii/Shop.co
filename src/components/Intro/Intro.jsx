import React from 'react';
import intro from '../../assets/images/intro.png';

function Intro()
{
    return (
        <>
            {/* Intro */}
            <div className='intro' style={{backgroundColor: 'var(--main)'}}>
                <div className='intro-container container pt-5'>
                    <div className='row align-items-center justify-content-center justify-content-xl-between'>
                        {/* Intro Description*/}
                        <div className='intro-description col-xl-5'>
                            <h1
                                className='mb-4'
                                style={{
                                    fontFamily: 'integralcf',
                                    fontSize: '60px',
                                    lineHeight: '60px',
                                    color: 'var(--black)',
                                }}
                            >
                                FIND FASHION THAT MATCHES YOUR STYLE
                            </h1>
                            <p
                                className='fs-5'
                                style={{color: 'var(--text)'}}
                            >
                                Browse through our diverse range of meticulously crafted garments, designed to bring out your individuality and cater to your sense of style.
                            </p>
                        </div>
                        {/* Intro Image*/}
                        <div className='intro-image col-xl-5 overflow-hidden text-center w-auto'>
                            <img src={intro} alt="intro"/>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Intro;
