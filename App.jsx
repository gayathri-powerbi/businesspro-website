
import { useState } from 'react';
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import Nav from 'react-bootstrap/Nav';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Form from 'react-bootstrap/Form';
import './App.css';

function App() {

  // Contact form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  // Handle input changes
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value
    }));
  };

  // Handle form submission
  const handleSubmit = (event) => {
    event.preventDefault();

    alert(`Thank you, ${formData.name}! Your message has been received.`);

    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
  };

  return (
    <>
      {/* NAVIGATION BAR */}
      <Navbar bg="dark" variant="dark" expand="lg" fixed="top">
        <Container>
          <Navbar.Brand href="#home">
            BusinessPro
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="main-navbar" />

          <Navbar.Collapse id="main-navbar">
            <Nav className="ms-auto">
              <Nav.Link href="#home">Home</Nav.Link>
              <Nav.Link href="#about">About</Nav.Link>
              <Nav.Link href="#services">Services</Nav.Link>
              <Nav.Link href="#projects">Projects</Nav.Link>
              <Nav.Link href="#testimonials">Testimonials</Nav.Link>
              <Nav.Link href="#statistics">Achievements</Nav.Link>
              <Nav.Link href="#contact">Contact</Nav.Link>
            </Nav>

            <Button
              variant="warning"
              className="ms-lg-3"
              href="#contact"
            >
              Get Started
            </Button>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* HOME SECTION */}
      <section id="home" className="py-5">
        <Container className="text-center py-5">
          <h1 className="display-3 fw-bold">
            Build Your Business With Us
          </h1>

          <p className="lead mt-3">
            We create modern digital solutions to help
            businesses grow and succeed.
          </p>

          <Button
            variant="primary"
            size="lg"
            href="#services"
            className="mt-3"
          >
            Explore Our Services
          </Button>
        </Container>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-5">
        <Container className="py-4">
          <div className="row align-items-center">

            <div className="col-md-6">
              <h2 className="fw-bold mb-3">
                About Our Company
              </h2>

              <p className="text-secondary">
                We are a technology-driven company focused
                on building innovative digital solutions.
                Our goal is to help businesses improve
                productivity and grow through technology.
              </p>

              <Button variant="primary" href="#contact">
                Learn More
              </Button>
            </div>

            <div className="col-md-6 mt-4 mt-md-0">
              <img
                src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800"
                alt="Modern IT office"
                className="img-fluid rounded shadow"
              />
            </div>

          </div>
        </Container>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="bg-light py-5">
        <Container className="py-4">

          <div className="text-center mb-5">
            <h2 className="fw-bold">Our Services</h2>
            <p className="text-secondary">
              Smart technology solutions for your business.
            </p>
          </div>

          <div className="row g-4">

            <div className="col-md-4">
              <Card className="h-100 shadow-sm">
                <Card.Body className="text-center p-4">
                  <h4>Web Development</h4>
                  <p className="text-secondary">
                    Modern and responsive websites using
                    React, HTML, CSS and JavaScript.
                  </p>
                  <Button variant="outline-primary" href="#contact">
                    Learn More
                  </Button>
                </Card.Body>
              </Card>
            </div>

            <div className="col-md-4">
              <Card className="h-100 shadow-sm">
                <Card.Body className="text-center p-4">
                  <h4>Data Analytics</h4>
                  <p className="text-secondary">
                    Business intelligence and interactive
                    dashboards to support better decisions.
                  </p>
                  <Button variant="outline-primary" href="#contact">
                    Learn More
                  </Button>
                </Card.Body>
              </Card>
            </div>

            <div className="col-md-4">
              <Card className="h-100 shadow-sm">
                <Card.Body className="text-center p-4">
                  <h4>Cloud Solutions</h4>
                  <p className="text-secondary">
                    Scalable cloud technology to improve
                    business performance.
                  </p>
                  <Button variant="outline-primary" href="#contact">
                    Learn More
                  </Button>
                </Card.Body>
              </Card>
            </div>

          </div>
        </Container>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="py-5">
        <Container className="py-4">

          <div className="text-center mb-5">
            <h2 className="fw-bold">Our Latest Projects</h2>
            <p className="text-secondary">
              Explore some of our innovative technology projects.
            </p>
          </div>

          <div className="row g-4">

            <div className="col-md-4">
              <Card className="h-100 shadow-sm">
                <Card.Img
                  variant="top"
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800"
                  alt="Business analytics dashboard"
                />
                <Card.Body>
                  <Card.Title>Business Analytics</Card.Title>
                  <Card.Text>
                    Interactive dashboards and business reporting
                    solutions for better decision-making.
                  </Card.Text>
                  <Button variant="primary">View Project</Button>
                </Card.Body>
              </Card>
            </div>

            <div className="col-md-4">
              <Card className="h-100 shadow-sm">
                <Card.Img
                  variant="top"
                  src="https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800"
                  alt="Website development"
                />
                <Card.Body>
                  <Card.Title>Website Development</Card.Title>
                  <Card.Text>
                    Responsive websites built using modern
                    frontend technologies.
                  </Card.Text>
                  <Button variant="primary">View Project</Button>
                </Card.Body>
              </Card>
            </div>

            <div className="col-md-4">
              <Card className="h-100 shadow-sm">
                <Card.Img
                  variant="top"
                  src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800"
                  alt="Cloud technology"
                />
                <Card.Body>
                  <Card.Title>Cloud Solutions</Card.Title>
                  <Card.Text>
                    Scalable cloud-based applications
                    for modern businesses.
                  </Card.Text>
                  <Button variant="primary">View Project</Button>
                </Card.Body>
              </Card>
            </div>

          </div>
        </Container>
      </section>
      

      {/* TESTIMONIALS SECTION */}
      <section id="testimonials" className="py-5">
        <Container className="py-4">

          <div className="text-center mb-5">
            <h2 className="fw-bold">What Our Clients Say</h2>
            <p className="text-secondary">
              Sample feedback showcasing our commitment to quality.
            </p>
          </div>

          <div className="row g-4">

            {/* TESTIMONIAL 1 */}
            <div className="col-md-4">
              <Card className="h-100 shadow-sm border-0">
                <Card.Body className="p-4">
                  <h4 className="text-warning">★★★★★</h4>

                  <Card.Text className="text-secondary">
                    "The team delivered a modern website with
                    excellent design and functionality. Great
                    experience working with them!"
                  </Card.Text>

                  <hr />

                  <h5 className="fw-bold mb-1">Alex Johnson</h5>
                  <p className="text-secondary small mb-0">
                    Business Owner
                  </p>
                </Card.Body>
              </Card>
            </div>

            {/* TESTIMONIAL 2 */}
            <div className="col-md-4">
              <Card className="h-100 shadow-sm border-0">
                <Card.Body className="p-4">
                  <h4 className="text-warning">★★★★★</h4>

                  <Card.Text className="text-secondary">
                    "Their analytics dashboard helped us
                    understand our business performance
                    and make better decisions."
                  </Card.Text>

                  <hr />

                  <h5 className="fw-bold mb-1">Sarah Williams</h5>
                  <p className="text-secondary small mb-0">
                    Marketing Manager
                  </p>
                </Card.Body>
              </Card>
            </div>

            {/* TESTIMONIAL 3 */}
            <div className="col-md-4">
              <Card className="h-100 shadow-sm border-0">
                <Card.Body className="p-4">
                  <h4 className="text-warning">★★★★★</h4>

                  <Card.Text className="text-secondary">
                    "Professional service, smooth communication
                    and reliable technology solutions.
                    Highly recommended!"
                  </Card.Text>

                  <hr />

                  <h5 className="fw-bold mb-1">Michael Brown</h5>
                  <p className="text-secondary small mb-0">
                    Project Manager
                  </p>
                </Card.Body>
              </Card>
            </div>

          </div>
        </Container>
      </section>
      

      {/* COMPANY STATISTICS SECTION */}
      <section id="statistics" className="py-5 bg-dark text-white">
        <Container className="py-4">

          <div className="text-center mb-5">
            <h2 className="fw-bold">Our Achievements</h2>
            <p className="text-light">
              Growing businesses through technology and innovation.
            </p>
          </div>

          <div className="row g-4 text-center">

            <div className="col-6 col-md-3">
              <h2 className="display-4 fw-bold text-warning">50+</h2>
              <p>Projects Completed</p>
            </div>

            <div className="col-6 col-md-3">
              <h2 className="display-4 fw-bold text-warning">30+</h2>
              <p>Happy Clients</p>
            </div>

            <div className="col-6 col-md-3">
              <h2 className="display-4 fw-bold text-warning">10+</h2>
              <p>Expert Team Members</p>
            </div>

            <div className="col-6 col-md-3">
              <h2 className="display-4 fw-bold text-warning">5+</h2>
              <p>Years Experience</p>
            </div>

          </div>
        </Container>
      </section>

      {/* CALL TO ACTION SECTION */}
      <section className="py-5 text-center text-white bg-primary">
        <Container className="py-4">
          <h2 className="fw-bold mb-3">
            Ready to Grow Your Business?
          </h2>

          <p className="lead mb-4">
            Let's build something amazing together.
            Contact our team today!
          </p>

          <Button
            variant="warning"
            size="lg"
            href="#contact"
          >
            Contact Us Today
          </Button>
        </Container>
      </section>




      {/* CONTACT SECTION */}
      <section id="contact" className="bg-light py-5">
        <Container className="py-4">

          <div className="text-center mb-5">
            <h2 className="fw-bold">Contact Us</h2>
            <p className="text-secondary">
              Let's discuss how we can help your business grow.
            </p>
          </div>

          <div className="row justify-content-center">
            <div className="col-md-7">

              <Form onSubmit={handleSubmit}>

                <Form.Group className="mb-3">
                  <Form.Label>Your Name</Form.Label>
                  <Form.Control
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Email Address</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Subject</Form.Label>
                  <Form.Control
                    type="text"
                    name="subject"
                    placeholder="Enter subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Message</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={4}
                    name="message"
                    placeholder="Write your message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                <Button variant="primary" type="submit">
                  Send Message
                </Button>

              </Form>

            </div>
          </div>
        </Container>
      </section>

      
      {/* FOOTER */}
      <footer className="bg-dark text-white pt-5 pb-3">
        <Container>
          <div className="row g-4">

            <div className="col-md-4">
              <h4 className="fw-bold text-warning">BusinessPro</h4>
              <p className="text-light">
                Building innovative digital solutions
                to help businesses grow and succeed.
              </p>
            </div>

            <div className="col-md-4">
              <h5>Quick Links</h5>
              <ul className="list-unstyled">
                <li><a href="#home" className="text-light text-decoration-none">Home</a></li>
                <li><a href="#about" className="text-light text-decoration-none">About</a></li>
                <li><a href="#services" className="text-light text-decoration-none">Services</a></li>
                <li><a href="#projects" className="text-light text-decoration-none">Projects</a></li>
                <li><a href="#testimonials" className="text-light text-decoration-none">Testimonials</a></li>
                <li><a href="#statistics" className="text-light text-decoration-none">Achievements</a></li>
                <li><a href="#contact" className="text-light text-decoration-none">Contact</a></li>
              </ul>
            </div>

            <div className="col-md-4">
              <h5>Contact Information</h5>
              <p className="text-light mb-2">Email: info@businesspro.com</p>
              <p className="text-light mb-2">Phone: +91 98765 43210</p>
              <p className="text-light">Location: India</p>
            </div>

          </div>

          <hr className="border-secondary" />

          <div className="text-center">
            <p className="mb-0 text-light">
              © 2026 BusinessPro. All Rights Reserved.
            </p>
          </div>

        </Container>
      </footer>


    </>
  );
}

export default App;
