import React from 'react';

function HeroSection() {
    return ( 
        <div className='container p-5 mb-5'>
            <div className='row text-center'>
                
                    <img src='media/homeHero.png' className='mb-5' alt='Hero Image'></img>
                    <h1 className='mt-5'>Inverst in everything</h1>
                    <p>Online platform to inverst in stocks, derivatives, mutual funds, and more</p>
                    <button class=" p-2 btn btn-primary fs-5 my-btn mb-5" >SignUp Now</button>
                
            </div>
            

        </div>
     );
}

export default HeroSection;