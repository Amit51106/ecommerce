export default function HomePage() {

  return (

    <div className="hero-bg">

      {/* NAVBAR */}

      <nav className="navbar">

        <h1 className="logo">
          ShopMate
        </h1>

        <div className="nav-links">

          <a
            href="/login"
            className="nav-btn login-btn"
          >
            Login
          </a>

          <a
            href="/signup"
            className="nav-btn signup-btn"
          >
            Signup
          </a>

        </div>

      </nav>

      {/* HERO */}

      <div className="hero-container">

        {/* LEFT */}

        <div className="hero-text">

          <h1>

            Discover The
            <span> Future </span>
            Of Shopping

          </h1>

          <p>

            Premium fashion,
            electronics, accessories,
            and everything you need
            — all in one place.

          </p>

          <div className="hero-buttons">

            <a
              href="/signup"
              className="primary-btn"
            >
              Get Started
            </a>

            <a
              href="/login"
              className="secondary-btn"
            >
              Explore
            </a>

          </div>

        </div>

        {/* RIGHT */}

        <div className="hero-image">

          <img
            src="https://images.unsplash.com/photo-1523275335684-37898b6baf30"
            alt=""
          />

        </div>

      </div>

    </div>
  );
}