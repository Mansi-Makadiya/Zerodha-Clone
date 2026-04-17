import React from 'react';
import HeroSection from './HeroSection';
import Brokrage from './Brokerage';
import OpenAccount from '../OpenAccount';

function PricingPage() {
    return ( 
        <>
            <HeroSection />
            <OpenAccount />
            <Brokrage />

        </>
     );
}

export default PricingPage;