import React from 'react';
function Hero() {
    return (  
<div class="container p-5 mb-5">
<div className="row text-center">
     <img
          src="media/images/landing.svg"
          alt="Hero Image"
          className="mb-5"
        />
    <h1>Welcome to Our Platform</h1>
    <p>Discover amazing features and services tailored just for you.</p>
    <button className='p-3 btn btn-primary fs-5' style={{width:"25%",margin:"0 auto"}}>Get Started</button>
</div>
</div>
    );
}


export default Hero;