import React from 'react';

function LeftImgSection({ImgURL , ProductHeading , ProductDescribtion , TryDemo , LearnMore , PlayStore , AppStore }) {
    return ( 
        <div className='container mt-5'>
            <div className='row'>
                <div className='col-6'>
                    <img src={ImgURL}></img>
                </div>
                <div className='col-6 mt-5 p-3'>
                    <h1>{ProductHeading}</h1>
                    <p className='text-muted'>{ProductDescribtion}</p>
                    <div className='p-3 mt-3'>
                        <a href={TryDemo}>TryDemo</a>
                        <a href={LearnMore} style={{ marginLeft: "50px" }}>LearnMore</a>
                    </div>

                    <div className="mt-3">
                        <a href={PlayStore}>
                            <img src='media/googlePlayBadge.svg'></img>
                        </a>
                        
                        <a href={AppStore}>
                            <img src='media/appstoreBadge.svg' style={{ marginLeft: "50px" }}></img>
                        </a>
                        
                    </div>
                </div>
            </div>
        </div>
     );
}

export default LeftImgSection;