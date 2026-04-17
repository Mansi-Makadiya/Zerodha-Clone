import React from 'react';

function HeroSection() {
    return (
        <div className='container'>
            <div className='row text-center p-5 mt-5 border-bottom'>
                <h1>Pricing</h1>

                <h3 className='text-muted fs-3 mt-3'>
                    Free equity investments and flat ₹20 traday and F&O trades
                </h3>
            </div>
            <div className='row'>
                <div className='col-4 p-4'>
                    <img src='media/pricing0.svg'></img>
                     <h1 className="fs-3 text-center">Free equity delivery</h1>
                    <p className='text-muted fs-5'>
                        All equity delivery investments (NSE, BSE), are absolutely free — ₹
                        0 brokerage.
                    </p>
                </div>
                <div className='col-4 p-4'>
                    <img src='media/pricingEquity.svg'></img>
                     <h1 className="fs-3 text-center">Intraday and F&O trades</h1>
                    <p className='text-muted fs-5'>
                        Flat Rs. 20 or 0.03% (whichever is lower) per executed order on
                        intraday trades across equity, currency, and commodity trades.
                    </p>
                </div>
                <div className='col-4 p-4'>
                    <img src='media/pricingMF.svg'></img>
                    <h1 className="fs-3 text-center">Free direct MF</h1>
                    <p className='text-muted fs-5'>
                        All direct mutual fund investments are absolutely free — ₹ 0
                        commissions & DP charges.
                    </p>
                </div>

            </div>
        </div>
    );
}

export default HeroSection;