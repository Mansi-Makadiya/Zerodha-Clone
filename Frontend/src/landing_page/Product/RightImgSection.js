import React from 'react';

function RightImgSection({ImgURL , ProductHeading , ProductDescribtion , LearnMore  }) {
    return ( 
        <div className='container mt-5'>
            <div className='row'>
                <div className='col-6 mt-5 p-5'>
                    <h1>{ProductHeading}</h1>
                    <p className='text-muted'>{ProductDescribtion}</p>
                    <div>
                        <a href={LearnMore} >LearnMore</a>
                    </div>

                </div>
                <div className='col-6'>
                    <img src={ImgURL}></img>
                </div>
            </div>
        </div>
     );
}

export default RightImgSection;