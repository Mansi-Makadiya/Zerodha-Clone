import React from 'react';
import HeroSection from './HeroSection';
import LeftImgSection from './LeftImgSection';
import RightImgSection from './RightImgSection';
import Universe from './Universe';

function ProductPage() {
    return (  
        <>
            <HeroSection/>

            <LeftImgSection 
            ImgURL="media/kite.png"
            ProductHeading="Kite"
            ProductDescribtion="Our ultra-fast flagship trading platform with streaming market data, advanced charts, an elegant UI, and more. Enjoy the Kite experience seamlessly on your Android and iOS devices."
            TryDemo="" 
            LearnMore="" 
            PlayStore=""
            AppStore="" 
            />

            <RightImgSection
            ImgURL="media/console.png"
            ProductHeading="Console"
            ProductDescribtion="The central dashboard for your Zerodha account. Gain insights into your trades and investments with in-depth reports and visualisations."
            LearnMore="" 
            />

            <LeftImgSection 
            ImgURL="media/coin.png"
            ProductHeading="Coin"
            ProductDescribtion="Buy direct mutual funds online, commission-free, delivered directly to your Demat account. Enjoy the investment experience on your Android and iOS devices."
            TryDemo="" 
            LearnMore="" 
            PlayStore=""
            AppStore="" 
            />

            <RightImgSection
            ImgURL="media/kiteconnect.png"
            ProductHeading="Kite Connect API"
            ProductDescribtion="Build powerful trading platforms and experiences with our super simple HTTP/JSON APIs. If you are a startup, build your investment app and showcase it to our clientbase."
            LearnMore=""  
            />

            <LeftImgSection 
            ImgURL="media/varsity.png"
            ProductHeading="Varsity mobile"
            ProductDescribtion="An easy to grasp, collection of stock market lessons with in-depth coverage and illustrations. Content is broken down into bite-size cards to help you learn on the go."
            TryDemo="" 
            LearnMore="" 
            PlayStore=""
            AppStore="" 
            />

            <p className="text-center mt-5 mb-5">
                Want to know more about our technology stack? Check out the Zerodha.tech blog.
            </p>
            
            <Universe/>
        </>
    );
}

export default ProductPage;