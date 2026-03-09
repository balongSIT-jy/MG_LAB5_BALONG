function Services(){
    return(
        <div className="container mt-4">
      <div className="text-center mb-4">
        <h2 className="fw-bold text-primary">University Services</h2>
        <p className="text-muted">Explore the digital and academic resources our University offers.</p>
      </div>

      <div className="row justify-content-center">
        <div className="col-md-10">
          <div className="accordion shadow-sm" id="servicesAccordion">
            
         
            <div className="accordion-item">
              <h2 className="accordion-header" id="headingOne">
                <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne">
                  Academic Services
                </button>
              </h2>
              <div id="collapseOne" className="accordion-collapse collapse show" data-bs-parent="#servicesAccordion">
                <div className="accordion-body">
                  <ul className="list-group list-group-flush">
                    <li className="list-group-item d-flex justify-content-between align-items-center">
                      Enrollment Status
                      <span className="badge bg-primary rounded-pill">View</span>
                    </li>
                    <li className="list-group-item d-flex justify-content-between align-items-center">
                      Transcript & Academic Records Requests
                      <span className="badge bg-primary rounded-pill">Apply</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="accordion-item">
              <h2 className="accordion-header" id="headingTwo">
                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo">
                  IT & Technical Support
                </button>
              </h2>
              <div id="collapseTwo" className="accordion-collapse collapse" data-bs-parent="#servicesAccordion">
                <div className="accordion-body">
                  <ul className="list-group list-group-flush">
                    <li className="list-group-item">Canvas / LMS Password Reset</li>
                    <li className="list-group-item">Campus Wi-Fi Registration</li>
                    <li className="list-group-item">Student Email Setup </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="accordion-item">
              <h2 className="accordion-header" id="headingThree">
                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree">
                  Student Life
                </button>
              </h2>
              <div id="collapseThree" className="accordion-collapse collapse" data-bs-parent="#servicesAccordion">
                <div className="accordion-body">
                  <p>Manage your campus ID, scholarship applications, and view your current tuition balance.</p>
                  <button className="btn btn-outline-primary btn-sm">Go to Portal</button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
    )
}

export default Services;