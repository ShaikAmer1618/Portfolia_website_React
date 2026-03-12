import React from "react";


function Home() {
  return (
  
<div className="pt-5">
      <div className="container">
      <div className="row text-center text-md-left align-items-center p-3">

        {/* Mobile Profile Image */}
        <div className="col-12 d-md-none mb-3">
          <img src="/assets/Profile.png" className="profile-pic" alt="Profile" />
        </div>

        {/* Profile Text */}
        <div className="col-12 col-md-6">
          <h1 className="name-heading">Hi, I am John, Creative Technologist</h1>
          <p className="description">
            Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint...
          </p>
          <button className="download-button">Download Resume</button>
        </div>

        {/* Desktop Profile Image */}
        <div className="col-12 col-md-6 d-none d-md-block">
          <img src="/assets/Profile.png" className="profile-pic-2" alt="Profile" />
        </div>

      </div>
    </div>

   {/* Recent post section */}
<div className="recent-posts-section">
  <div className="container">
    <div className="row">

      {/* Mobile Heading */}
      <div className="col-12 d-md-none mb-3">
        <h2 className="recent-posts-heading-section">Recent Post</h2>
      </div>

      {/* Desktop Heading */}
      <div className="col-12 d-none d-md-flex justify-content-between align-items-center mb-4">
        <h2 className="recent-posts-heading-section-MD m-3">Recent Post</h2>
        <a href="#" className="recent-posts-link-section-MD text-decoration-none m-3 ">
          View All
        </a>
      </div>

      <div className="col-12 col-md-6 mb-4">
        <div className="recent-posts-card-container p-3 border rounded shadow-sm h-100">
          <h3 className="recent-posts-card-heading">
            Making a design system from scratch
          </h3>
          <div className="d-flex align-items-center text-muted small mb-2">
            <span>12 Feb 2020</span>
            <span className="mx-2">|</span>
            <span>Design, Pattern</span>
          </div>
          <p className="recent-posts-card-para">
            Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.
            Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.
          </p>
        </div>
      </div>

      <div className="col-12 col-md-6 mb-4">
        <div className="recent-posts-card-container p-3 border rounded shadow-sm h-100">
          <h3 className="recent-posts-card-heading">
            Making a design system from scratch
          </h3>
          <div className="d-flex align-items-center text-muted small mb-2">
            <span>12 Feb 2020</span>
            <span className="mx-2">|</span>
            <span>Design, Pattern</span>
          </div>
          <p className="recent-posts-card-para">
            Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.
            Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.
          </p>
        </div>
      </div>

    </div>
  </div>
</div>


{/* Feature Section */}
<div className="feature-bg">
  <div className="container">
    <div className="row">

      <div className="col-12 text-center text-md-start">
        <p className="featured-para">Featured Works</p>
      </div>

      <div className="col-12 col-md-4">
        <img src="assets/Rectangle2.png" className="w-100  pb-4" alt="Designing Dashboards" />
      </div>

      <div className="col-12 col-md-6">
        <div>
          <h3 className="featured-heading">Designing Dashboards</h3>
          <div className="d-flex text-muted small">
            <span className="year">2020</span>
            <span className="mx-2">|</span>
            <span className="category">Dashboard</span>
          </div>
          <p className="featured-description">
            Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.
            Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.
          </p>
        </div>
      </div>

      <div className="col-12">
        <hr style={{ border: "0", height: "2px", backgroundColor: "#E0E0E0", margin: "20px 0" }} />
      </div>

      <div className="col-12 col-md-4">
        <img src="assets/Rectangle2.png" className="w-100  pb-4" alt="Designing Dashboards" />
      </div>

      <div className="col-12 col-md-6">
        <div>
          <h3 className="featured-heading">Designing Dashboards</h3>
          <div className="d-flex text-muted small">
            <span className="year">2020</span>
            <span className="mx-2">|</span>
            <span className="category">Dashboard</span>
          </div>
          <p className="featured-description">
            Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.
            Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.
          </p>
        </div>
      </div>

      <div className="col-12">
        <hr style={{ border: "0", height: "2px", backgroundColor: "#E0E0E0", margin: "20px 0" }} />
      </div>

      <div className="col-12 col-md-4">
        <img src="assets/Rectangle2.png" className="w-100  pb-4" alt="Designing Dashboards" />
      </div>

      <div className="col-12 col-md-6">
        <div>
          <h3 className="featured-heading">Designing Dashboards</h3>
          <div className="d-flex text-muted small">
            <span className="year">2020</span>
            <span className="mx-2">|</span>
            <span className="category">Dashboard</span>
          </div>
          <p className="featured-description">
            Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.
            Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.
          </p>
        </div>
      </div>

      <div className="col-12">
        <hr style={{ border: "0", height: "2px", backgroundColor: "#E0E0E0", margin: "20px 0" }} />
      </div>

    </div>
  </div>
</div>

<div class="footer-bg-container">
            <div class="social-media-container d-flex  justify-content-center">
                <div>
                    <img src="assets/fb.png" className="media-image" alt="Facebook"/>
                </div>
                <div>
                    <img src="assets/Vector.png" class="media-image" alt="Vector"/>

                </div>
                <div>
                    <img src="assets/Group.png" class="media-image" alt="Group"/>

                </div>
                <div>
                    <img src="assets/Linkedin.png" class="media-image" alt="LinkedIn"/>    

                </div>
            </div>
            <p class="para-icons text-center">Copyright ©2020 All rights reserved </p>
  </div>        




</div>
  );
}

export default Home;
