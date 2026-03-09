function Contact(){
    return(
    <div className="container mt-4">
      <div className="text-center mb-4">
        <h2 className="fw-bold text-primary">Contact IT Support</h2>
      </div>
      <div className="row g-5">
        <div className="col-lg-7">
          <div className="card shadow-sm p-6">
            <h3 className="mb-4">Send a Request</h3>
            <form>
              <div className="mb-3">
                <label className="form-label">Full Name</label>
                <input type="text" className="form-control" placeholder="Enter your full name" />
              </div>
              <div className="mb-3">
                <label className="form-label">Student ID</label>
                <input type="text" className="form-control" placeholder="0000-0000-00" />
              </div>
              <div className="mb-3">
                <label className="form-label">University Email</label>
                <input type="email" className="form-control" placeholder="studentid@university.edu" />
              </div>
              <div className="mb-3">
                <label className="form-label">Issue Category</label>
                <select className="form-select">
                  <option>LMS/Canvas Support</option>
                  <option>Wi-Fi & Connectivity</option>
                  <option>Software Licensing</option>
                  <option>Other Technical Issue</option>
                </select>
              </div>
              <div className="mb-3">
                <label className="form-label">Message</label>
                <textarea className="form-control"  placeholder="Describe your concern..."></textarea>
              </div>
              <button type="submit" className="btn btn-primary w-100">Submit Request</button>
            </form>
          </div>
        </div>

        <div className="col-lg-5">
          <div className="p-4 bg-light rounded-3 shadow-sm h-100">
            <h3 className="mb-4">Department Info</h3>
            <ul className="list-unstyled">
              <li className="mb-3">
                <strong>Location:</strong><br />
                SIT Building, 2nd Floor, Room 204
              </li>
              <li className="mb-3">
                <strong>Email:</strong><br />
                it-support@university.edu
              </li>
              <li className="mb-3">
                <strong> Phone:</strong><br />
                (074) 442-XXXX | Local 123
              </li>
              <li className="mb-3">
                <strong> Office Hours:</strong><br />
                Monday - Friday: 8:00 AM - 5:00 PM
              </li>
            </ul>
            
          </div>
        </div>
      </div>
    </div>
    )
}

export default Contact;