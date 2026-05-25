export default function Hero() {
  return (
    <section className="hero">
      <div className="heroContent">
        <h1>Discover Amazing Products</h1>
        <p>
          Shop the latest trends with unbeatable prices and fast delivery.
        </p>

        <div className="heroButtons">
          <button className="btn primaryBtn">Shop Now</button>
          <button className="btn">Explore</button>
        </div>
      </div>

      <div className="heroImage">
        <img
          src="https://images.unsplash.com/photo-1523275335684-37898b6baf30"
          alt="Shopping"
        />
      </div>
    </section>
  );
}