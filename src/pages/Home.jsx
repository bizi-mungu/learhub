import React from "react";


const HomePage = () => {
  return (
    <div className="home-container">

      {/* ---------- HERO SECTION ---------- */}
      <section className="hero-section">
        <h1 className="hero-title">
          Unlock Your Potential. Master New Skills.
        </h1>

        <p className="hero-subtitle">
          Access hundreds of expert-led courses anytime, anywhere. Start your learning journey with LearnHub today.
        </p>

        <button className="hero-btn">Explore Courses</button>
      </section>

      {/* ---------- POPULAR COURSES ---------- */}
      <section className="courses-section">
        <h2 className="section-title">Explore Our Popular Courses</h2>

        <div className="courses-grid">

          <div className="course-card">
            <img src="https://images.unsplash.com/photo-1518770660439-4636190af475" alt="ReactJS" />
            <div className="course-info">
              <h3>ReactJS development</h3>
              <p>shema cedrick</p>
              <span className="rating">⭐ 4.9 Stars</span>
            </div>
          </div>

          <div className="course-card">
            <img src="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c" alt="Digital Marketing" />
            <div className="course-info">
              <h3>Digital Marketing</h3>
              <p>Lebron James</p>
              <span className="rating">⭐ 4.8 Stars</span>
            </div>
          </div>

          <div className="course-card">
            <img src="https://images.unsplash.com/photo-1535223289827-42f1e9919769" alt="Blockchain" />
            <div className="course-info">
              <h3>Blockchain and Machine Learning</h3>
              <p>Stephen Curry</p>
              <span className="rating">⭐ 4.9 Stars</span>
            </div>
          </div>

        </div>

        <button className="view-all-btn">View All Courses</button>
      </section>

      {/* ---------- TESTIMONIALS ---------- */}
      <section className="testimonials-section">
        <h2 className="section-title">What Our Students Say</h2>

        <div className="testimonials-grid">

          <div className="testimonial-card">
            <img
              src="https://avatar.iran.liara.run/public/13"
              alt="student"
              className="testimonial-img"
            />
            <p className="testimonial-text">
              "LearnHub has been a game-changer for my career. The courses are practical, well-structured, and taught by industry experts. I landed a new job thanks to the skills I gained here!"
            </p>
            <h4>Jane Doe</h4>
            <span>Web Developer</span>
          </div>

          <div className="testimonial-card">
            <img
              src="https://avatar.iran.liara.run/public/7"
              alt="student"
              className="testimonial-img"
            />
            <p className="testimonial-text">
              "The flexibility to learn at my own pace was perfect for my busy schedule. The community forums are incredibly helpful. Highly recommended for anyone looking to upskill."
            </p>
            <h4>John Doe</h4>
            <span>Marketing Manager</span>
          </div>

        </div>
      </section>

    </div>
  );
};

export default HomePage;
