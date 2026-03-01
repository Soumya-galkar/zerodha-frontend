import React from 'react';
function Pricing() {
    return (
<div className='container'>
    <div className='row text-center mb-5'>
        <div className='col-4'>
            <h1 className='mb-3'>Unbeatable Pricing</h1>
            <p>we offer competitive pricing with no hidden fees or surprises.</p>
<a href='' style={{textDecoration:"none"}} >Try Kite demo  <i class="bi bi-arrow-right"></i></a>

        </div>
        <div className='col-2'></div>
        <div className='col-6'>
            <div className='row text-center border p-2'>
                <div className='col border'>
                    <h1>0</h1>
                    <p>Free Forever</p>
                </div>
                <div className='col p-2 border'>
                    <h1>₹20</h1>
                    <p>Per Trade</p>
                </div>
            </div>
        </div>

        </div>
    </div>
        
      );
}

export default Pricing;