import React from 'react';
import HeroSection from './HeroSection';

import Award from './Award';
import Pricing from './Pricing';
import Education from './Education';
import State from './State';

import OpenAccount from '../OpenAccount';

function HomePage() {
    return ( 
        <>
        
        <HeroSection />
        <Award />
        <State />
        <Pricing />
        <Education />
        <OpenAccount />
        

        </>
        

     );
}

export default HomePage;