function About() {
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
<h1>About Our Store</h1>

        <p>
          Welcome to our Electronics Store 🚀 — your one-stop destination
          for the latest gadgets and technology.
        </p>

        <p>
          We deal in Mobiles, Laptops, Headphones, Smart Watches and more
          at the best prices.
        </p>

        <h3>Why Choose Us?</h3>

        <ol>
        ✔ High Quality Products
          ✔ Affordable Pricing✔ Fast Delivery✔ 24/7 Customer Support
        </ol>

        <button a href="/Products">Explore Products</button>

      <footer>
        <p>Thanks for visiting us</p>
      </footer>
    </div>
  );
}

export default About;
