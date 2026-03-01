import React from 'react';
function Hero() {
    return (
        <section className="container-fluid mt-5" id='supporthero'>
          <div className=' p-5 mt-5 mb-5 ' id='supportwrapper'>
          <h5 className='fs-2'>Support Portal</h5>
          <a href=''>Track Tickets</a>     
          </div>
          <div className='row p-3 mt-2 mb-1 mx-5'>
            <div className='col-6 p-4 mt-1 mb-5'>
                <h2 className='fs-3'>Search for an answer or browser help topics to create a ticket</h2>
            <input type='text' placeholder='Eg:how do i activate my account' className='form-control' />
            </div>
            <div className='col-6 p-5 mt-1 mb-5'>
                <h2 className='fs-3'>Featured</h2>
                <ol>
                    <li><a href=''>Current Takovers and Delisting - Janurary 2024</a></li>
                    <li><a href=''>Latest Intraday leverages-MIS & CO</a></li>
</ol>
            </div>
          </div>
        </section>
    );
}

export default Hero;
