import React from 'react';

function Universe() {
    return (
        <div className='container mt-5'>
            <div className='row text-center'>
                <h1>The Zerodha Universe</h1>
                <p>
                    Extend your trading and investment experience even further with our
                    partner platforms
                </p>

                
                <div className='col-4  mt-3 mb-3 p-3'>
                    <img src="media/smallcaseLogo.png"></img>
                    <p cl className='text-muted mt-2'>Thematic investment platform</p>               
                </div>

                <div className='col-4 mt-3 mb-3 p-3'>
                    <img style={{width:"40%"}}src="media/streakLogo.png"></img>
                    <p className='text-muted mt-2'>Algo & strategy platform</p>
                </div>

                <div className='col-4 mt-3 mb-3 p-3'>
                    <img style={{width:"40%"}} src="media/sensibullLogo.svg"></img>
                    <p className='text-muted mt-2'>Options trading platform</p>
                </div>

                <div className='col-4 mt-3 mb-3 p-3'>
                    <img style={{width:"40%"}}src="media/zerodhaFundhouse.png"></img>
                    <p className='text-muted mt-2'>Asset management</p>
                </div>

                <div className='col-4 mt-3 mb-3 p-3'>
                    <img src="media/goldenpiLogo.png"></img>
                    <p className='text-muted mt-2'>Bonds trading platform</p>
                </div>

                <div className='col-4 mt-3 mb-3 p-3'>
                    <img style={{width:"30%"}} src="media/dittoLogo.png"></img>
                    <p className='text-muted mt-2'>Personalized advise on life</p>

                </div>
            </div>
        </div>
    );
}

export default Universe;