import React from 'react';

function HeroSection() {
    return (  
        <div className='container mt-5'>
            <div className='text-center mt-3'>
                <h1>Technology</h1>
                <h4 className='text-muted mt-3'>Sleek,modern and intuitive trading plateform</h4>
                <p className='mt-3' style={{textDecoration:"none"}} >Check out out  <a href=''>investment offering <i class="fa-solid fa-arrow-right-long"></i> </a> </p>
            </div>
        </div>
    );
}

export default HeroSection;