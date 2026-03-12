import React from "react";
import './Blog.css';

function Blog() {
  return (
    <div className="pt-5">
    <div className="container pt-md-5">
      <div className="row">
        <div className="col-12">
          <h1 className="blog-heading">Blog</h1>
        </div>

        <div className="col-12 p-3">
          <div class="blog-container">
          <h1 className="blog-description-heading">UI Interactions of the week</h1>
          <span className="blog-date">12 Feb 2019</span>
          <span> | </span>
          <span className="blog-niche">Express, Handlebars</span>
          <p className="blog-description-para">
            Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.
            Velit officia consequat duis enim velit mollit. Exercitation veniam
            consequat sunt nostrud amet.
          </p>
          </div>
          <div className="col-12">
        <hr style={{ border: "0", height: "2px",  backgroundColor: "#E0E0E0", border: "1px solid", margin: "20px 0" }} />
      </div>
        </div>

        <div className="col-12 p-3">
          <h1 className="blog-description-heading">UI Interactions of the week</h1>
          <span className="blog-date">12 Feb 2019</span>
          <span> | </span>
          <span className="blog-niche">Express, Handlebars</span>
          <p className="blog-description-para">
            Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.
            Velit officia consequat duis enim velit mollit.
          </p>
          <div className="col-12">
        <hr style={{ border: "0", height: "2px", backgroundColor: "#E0E0E0", border: "1px solid", margin: "20px 0" }} />
      </div>
        </div>

        <div className="col-12 p-3">
          <h1 className="blog-description-heading">UI Interactions of the week</h1>
          <span className="blog-date">12 Feb 2019</span>
          <span> | </span>
          <span className="blog-niche">Express, Handlebars</span>
          <p className="blog-description-para">
            Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.
          </p>
          <div className="col-12">
        <hr style={{ border: "0", height: "2px",  backgroundColor: "#E0E0E0", border: "1px solid", margin: "20px 0" }} />
      </div>
        </div>

        <div className="col-12 p-3">
          <h1 className="blog-description-heading">UI Interactions of the week</h1>
          <span className="blog-date">12 Feb 2019</span>
          <span> | </span>
          <span className="blog-niche">Express, Handlebars</span>
          <p className="blog-description-para">
            Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.
          </p>
          <div className="col-12">
        <hr style={{ border: "0", height: "2px", backgroundColor: "#E0E0E0", border: "1px solid", margin: "20px 0" }} />
      </div>
        </div>
      </div>

      <div className="footer-bg-container">
  <div className="social-media-container d-flex justify-content-center mt-5">
    <div>
      <img src="assets/fb.png" className="media-image" alt="Facebook" />
    </div>

    <div>
      <img src="assets/Vector.png" className="media-image" alt="Vector" />
    </div>

    <div>
      <img src="assets/Group.png" className="media-image" alt="Group" />
    </div>

    <div>
      <img src="assets/Linkedin.png" className="media-image" alt="LinkedIn" />
    </div>
  </div>

  <p className="para-icons text-center pb-3">
    Copyright ©2020 All rights reserved
  </p>
</div>
</div>






    </div>
  );
}

export default Blog;