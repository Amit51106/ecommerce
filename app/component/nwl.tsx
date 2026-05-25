export default function Newsletter() {
  return (
    <section className="newsletter">
      <h2>Join Us on Social Media</h2>

      <p>Get updates about new arrivals and special offers.</p>

      <div className="newsletterForm">
        <input type="email" placeholder="Enter your email" />
        <button className="btn primaryBtn">Subscribe</button>
      </div>
    </section>
  );
}