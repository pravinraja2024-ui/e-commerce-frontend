function Home() {
  return (
    <div>
        <header>
      <h1>Welcome to our Website</h1>
</header>
       <div className="solo">
            <nav>
        <ul className="nav-menu">
        <li><a href="/">Home</a></li>
         <li><a href="cart"> Cart</a></li> 
        <li><a href="/Products"> Product</a></li>
        <li><a href="/About"> About</a></li>
      </ul>
      </nav>
      </div>
      <br></br>
      <p>This is my E-commerce wbsite which is for Electronic gadgets.</p>
      <div>
        <h1 >Big Electronics Sale 🔥</h1>
        <p><b>Up to 50% OFF on,</b></p>
       
      </div>
              <h2>Mobile phones</h2>

      <div className="cardhome">
        <img src="https://www.triveniworld.com/cdn/shop/articles/top-mobile-phones-of-2025-guides-and-reviews-triveni-world.webp?v=1736040418&width=600"></img>
        <div className="cardhome">
        <h2>Laptops</h2>
        <img src="https://5.imimg.com/data5/PA/AG/AP/SELLER-28111010/all-variety-of-i3-laptop-i5-laptops-i7-laptop-amd-laptop-gaming-laptop-commercial-laptop-.jpg"></img>
        
        </div>
        </div>
 <br></br><a href="/Products">See More Products</a>

      {/* PRODUCTS */}
      <h2 style={{ marginLeft: "10px" }}>Trending Products</h2>

      

      <footer>
        <p>Thanks for visiting us</p>
      </footer>
    </div>
  )
}

export default Home;