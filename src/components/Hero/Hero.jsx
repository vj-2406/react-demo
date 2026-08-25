import "./Hero.css";

function Hero() {
  const getGreeting = () => {
    const hour = new Date().getHours();

    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";

    return "Good evening";
  };

  return (
    <section className="hero-section" id="hero">
      <h1>
        {getGreeting()}, I'm Vijaya Lakshmi 👋
      </h1>

      <p className="tagline">
        I am a passionate web developer from Bangalore.
      </p>

      <div className="hero-buttons">
        <a href="#projects" className="btn btn-primary">
          View Projects
        </a>

        <a href="#contact" className="btn btn-secondary">
          Contact Me
        </a>
      </div>
    </section>
  );
}

export default Hero;