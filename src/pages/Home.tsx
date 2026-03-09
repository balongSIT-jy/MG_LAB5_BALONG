import { Link } from "react-router-dom";
function  Home(){
    return(
        <div className="container mt-5">
      <div className="p-5 mb-4 bg-primary text-white rounded-3 shadow">
        <div className="container-fluid py-5">
          <h1 className="display-5 fw-bold">University Student Portal</h1>
          <p className="col-md-16 fs-6">
           <b>Welcome to the University Student Portal! </b>Access your academic records, campus services,
             and IT support all in one place.
          </p>
          <Link to="/services" className="btn btn-light btn-lg px-4">
            Explore Services
          </Link>
        </div>
      </div>

      <div className="row align-items-md-stretch">
        <div className="col-md-4">
          <div className="h-100 p-4 bg-light border rounded-3 shadow-sm">
            <h3>Academic</h3>
            <p>Check your current enrollment status and view your grades for the semester.</p>
            <button className="btn btn-outline-primary">View Grades</button>
          </div>
        </div>
        <div className="col-md-4">
          <div className="h-100 p-4 bg-light border rounded-3 shadow-sm">
            <h3>Campus News</h3>
            <p>Stay updated with the latest announcements from the university administration.</p>
            <button className="btn btn-outline-primary">Read News</button>
          </div>
        </div>
        <div className="col-md-4">
          <div className="h-100 p-4 bg-light border rounded-3 shadow-sm">
            <h3>Help & Support</h3>
            <p>Having troubles with the portal? Our IT team is here to help with your concerns.</p>
            <Link to="/contact" className="btn btn-outline-primary">Contact</Link>
          </div>
        </div>
      </div>
    </div>
    )
}

export default Home;