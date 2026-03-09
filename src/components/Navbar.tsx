import { Link } from "react-router-dom";
import './Navbar.css';
function Navbar() {
    return(
        <nav>
            <ul className="nav nav-tabs" id="myTab" role="tablist">
  <Link to="/" className="nav-item" role="presentation">
    <button className="nav-link active" id="home-tab" data-bs-toggle="tab" data-bs-target="#home-tab-pane" type="button" role="tab" aria-controls="home-tab-pane" aria-selected="true">Home</button>
  </Link>
  <Link to="/about" className="nav-item" role="presentation">
    <button className="nav-link" id="about-tab" data-bs-toggle="tab" data-bs-target="#profile-tab-pane" type="button" role="tab" aria-controls="profile-tab-pane" aria-selected="false">About</button>
  </Link>
  <Link to="/contact" className="nav-item" role="presentation">
    <button className="nav-link" id="contact-tab" data-bs-toggle="tab" data-bs-target="#contact-tab-pane" type="button" role="tab" aria-controls="contact-tab-pane" aria-selected="false">Contact</button>
  </Link>
   <Link to="/services" className="nav-item" role="presentation">
    <button className="nav-link" id="contact-tab" data-bs-toggle="tab" data-bs-target="#contact-tab-pane" type="button" role="tab" aria-controls="contact-tab-pane" aria-selected="false">Services</button>
  </Link>
</ul>
            <div className="tab-content" id="myTabContent">
  <div className="tab-pane fade show active" 
  id="home-tab-pane" role="tabpanel" aria-labelledby="home-tab">...</div>
  <div className="tab-pane fade" id="profile-tab-pane"
   role="tabpanel" aria-labelledby="profile-tab" >...</div>
  <div className="tab-pane fade" id="contact-tab-pane"
   role="tabpanel" aria-labelledby="contact-tab" >...</div>
  <div className="tab-pane fade" id="disabled-tab-pane" 
  role="tabpanel" aria-labelledby="disabled-tab" >...</div>
</div>
        </nav>
    )
}

export default Navbar