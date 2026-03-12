import react from "react";
import "./work.css"

function Work(){
    return(
        <div className="pt-5">
            <div class="container">
                <div class="row">
                    <div class="col-12">
                        <h1 class="work-heading pt-5">Designing Dashboards with usability in mind</h1>
                        
                            <span class="work-date">12 Feb 2020 </span>
                            <span class="work-designation">Dashboard, User Experience Design</span>
                        <p class="work-para">Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.</p>
                    </div>
                    <div class="col-12">
                        <img src="assets/Rectangle 4.png" alt="image" class="work-image"/>
                    </div>
                </div>
            </div>

            <div class="container">
                <div class="row">
                    <div class="col-12">
                        <h1 class="work-heading">Designing Dashboards with usability in mind</h1>           
                            <span class="work-date">12 Feb 2020 </span>
                            <span class="work-designation">Dashboard, User Experience Design</span>
                        <p class="work-para">Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.</p>
                    </div>
                    <div class="col-12">
                        <img src="assets/Rectangle 5.png" alt="image" class="work-image"/>
                        <img src="assets/Rectangle 6.png" alt="image" class="work-image"/>
                    </div>
                </div>
            </div>


    <div className="footer-bg-container pb-5 pt-3">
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
    )
}
export default Work;