import React from 'react';
function Stats() {
    return (  
<div className="container p-5 mb-5">
<div className="row p-5 ">
<div className="col-6 p-5 ">
    <h1 className="fs-2 mb-5">Trust with confidence</h1>
    <br></br>
    <h2 className="fs-4">Customber-first always</h2>
    <p className='text-muted'>We prioritize our customers' needs and satisfaction above all else. Our dedicated support team is always ready to assist you, ensuring a seamless and enjoyable experience.</p>

    <h2 className="fs-4">No spam or gimmicks</h2>
    <p>We prioritize our customers' needs and satisfaction above all else. Our dedicated support team is always ready to assist you, ensuring a seamless and enjoyable experience.</p>
    
    <h2 className="fs-4">Do better with money</h2>
    <p>We prioritize our customers' needs and satisfaction above all else. Our dedicated support team is always ready to assist you, ensuring a seamless and enjoyable experience.</p>

        
</div>
<div className='col-6 p-5'>
<img src='media/ecosystem.png'  width={"85%"} ></img>
<div className='text-center'>
    <a href='' className='mx-5' style={{textDecoration:"none"}}>Explore our product</a><i class="bi bi-arrow-right"></i>
    <a href=''> Try Kite</a>

</div>
</div>
</div>
</div>

    );
}

export default Stats ;