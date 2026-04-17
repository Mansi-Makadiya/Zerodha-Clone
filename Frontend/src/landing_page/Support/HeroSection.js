import React from 'react';

function HeroSection() {
    return (
        <section className='container-fluid' id='support-hero'>

            <div className='p-5' id='support-wraper'>
                <h4>Support Portal</h4>
                <a href=''>Track Ticket</a>
            </div>

            <div className='row p-5 m-3' >
                <div className='col-6 p-3' >
                    <h1 style={{fontSize: "24px", fontWeight: "500"}} className='mb-4'>
                        Search for an answer or browse help topics<br/> to create a ticket
                    </h1>

                    <input placeholder="Eg. how do I activate F&O" />
                    <br/>

                    <br />
                    <a href="">Track account opening</a>
                    <a href="">Track segment activation</a>
                    <a href="">Intraday margins</a>
                    <a href="">Kite user manual</a>
                </div>
                <div className='col-6 p-3' >
                    <h1 style={{fontSize: "24px", fontWeight: "500"}}>
                        Featured
                    </h1>

                    <ol>
                        <li ><a href="" className='fs-6'>Current Takeovers and Delisting - January 2024</a></li>
                        <li><a href="" className='fs-6'>Latest Intraday leverages - MIS & CO</a></li>
                    </ol>
                    
                    
                </div>
            </div>
        </section>
    );
}

export default HeroSection;