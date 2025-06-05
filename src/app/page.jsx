'use client'
import React from 'react'
import Image from 'next/image';
import { Row, Col, Card, Button, Badge } from 'react-bootstrap'
import Link from 'next/link';




{/* Popular Courses */ }
const courses = [
  {
    id: 1,
    title: 'Full Stack Web Development',
    description: 'Master HTML, CSS, JavaScript, React, Node.js, and MongoDB to build complete web applications from scratch.',
    duration: '6 months',
    students: 245,
    rating: 4.9,
    price: 'Rs. 45,000',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300',
    category: 'web',
    skills: ['React & Node.js', 'MongoDB Database', 'REST APIs']
  },
  {
    id: 2,
    title: 'React Native Mobile Development',
    description: 'Build cross-platform mobile apps for iOS and Android using React Native and Expo.',
    duration: '4 months',
    students: 189,
    rating: 4.8,
    price: 'Rs. 38,000',
    image: 'https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300',
    category: 'mobile',
    skills: ['React Native', 'Expo', 'Native APIs']
  },
  {
    id: 3,
    title: 'Data Science & Analytics',
    description: 'Learn Python, ML, AI, and data visualization to become a data science professional.',
    duration: '8 months',
    students: 156,
    rating: 4.9,
    price: 'Rs. 55,000',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300',
    category: 'data',
    skills: ['Python Programming', 'Machine Learning', 'Data Visualization']
  }
];

// Latest News & Updates
const newsItems = [
  {
    tag: 'Course Launch',
    date: '12/15/2023',
    title: 'New Advanced React Course Launching January 2024',
    description: 'Master the latest React 18 features, Server Components, and Next.js 14 in our comprehensive new course designed for intermediate developers.',
    image: '/news1.jpg',
    link: '/news/react-course-launch'
  },
  {
    tag: 'Success Story',
    date: '12/10/2023',
    title: '100% Job Placement Achieved for November Batch',
    description: 'Our November 2023 Full Stack Development batch achieved 100% job placement with average salary of Rs. 80,000 per month.',
    image: '/news2.jpg',
    link: '/news/job-placement-november'
  },
  {
    tag: 'Workshop',
    date: '12/8/2023',
    title: 'Free AI & Machine Learning Workshop This Weekend',
    description: 'Join our free weekend workshop to explore the fundamentals of AI and ML. Learn about ChatGPT, image generation, and practical applications.',
    image: '/news3.jpg',
    link: '/news/ai-workshop'
  }
];


function page() {
  return (
    <>

      {/* Image section */}
      <section className='py-2 mt-5'>
        <div
          className="bg-dark text-white position-relative"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            width: '100%',
            minHeight: '100vh', // Use minHeight for better mobile compatibility
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <div className="bg-black bg-opacity-50 w-100 h-100 position-absolute top-0 start-0"></div>

          <div className="container position-relative text-center text-lg-start">
            <h1 className="display-4 fw-bold text-white">
              Master Technology Skills at{' '}
              <span className="text-warning">Tech Space Nepal</span>
            </h1>
            <p className="lead text-light mt-3 mb-4">
              Join Nepal’s premier IT training institute and transform your career with
              hands-on learning, industry experts, and guaranteed job placement assistance.
            </p>

            <div className="d-flex flex-column flex-sm-row gap-3 mb-5 justify-content-center justify-content-lg-start">
              <button className="btn btn-primary btn-lg">
                <i className="bi bi-play-fill me-2"></i> Start Learning Today
              </button>
              <button className="btn btn-light btn-lg text-dark">
                <i className="bi bi-telephone me-2"></i> Call Now: +977-1-4444444
              </button>
            </div>

            <div className="container">
              <div className="row text-center text-white">
                <div className="col-6 col-md-3 mb-3">
                  <h4 className="text-warning fw-bold">5000+</h4>
                  <p className="mb-0">Students Trained</p>
                </div>
                <div className="col-6 col-md-3 mb-3">
                  <h4 className="text-warning fw-bold">50+</h4>
                  <p className="mb-0">Courses Offered</p>
                </div>
                <div className="col-6 col-md-3 mb-3">
                  <h4 className="text-warning fw-bold">95%</h4>
                  <p className="mb-0">Job Placement</p>
                </div>
                <div className="col-6 col-md-3 mb-3">
                  <h4 className="text-warning fw-bold">10+</h4>
                  <p className="mb-0">Years Experience</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
     




      {/* About page */}
      <section className='py-4'>
        <div className="container">
          <div className="row align-items-center">
            {/* Text Section */}
            <div className="col-md-6">
              <h2 className="fw-bold mb-4">Our Story</h2>
              <p>
                Founded in 2013, Tech Space Nepal began with a simple mission: to bridge the gap between academic learning and industry requirements in Nepal's growing technology sector.
              </p>
              <p>
                What started as a small training center with just 5 students has grown into Nepal's premier IT training institute, having trained over 5,000 students and maintained a 95% job placement rate.
              </p>
              <p>
                Today, we continue to evolve our curriculum based on industry trends and employer feedback, ensuring our graduates are job-ready and equipped with the latest skills.
              </p>
              <div className="d-flex gap-4 mt-4">
                <div className="text-center">
                  <h4 className="text-primary">10+</h4>
                  <p className="fw-semibold">Years of Excellence</p>
                </div>
                <div className="text-center">
                  <h4 className="text-primary">25+</h4>
                  <p className="fw-semibold">Expert Instructors</p>
                </div>
              </div>
            </div>

            {/* Image Section */}
            <div className="col-md-6 position-relative">
              <div className="shadow rounded overflow-hidden">
                <img className='w-100' src="https://images.unsplash.com/photo-1556761175-b413da4baf72?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" alt="" />
              </div>
              {/* Badge */}
              <div className="position-absolute bottom-0 start-0 translate-middle-y bg-white shadow p-3 rounded">
                <h5 className="text-primary m-0">2013</h5>
                <small className="text-muted">Established</small>
              </div>
            </div>
          </div>
        </div>

      </section>


      {/* Popular Courses */}
      <section className='shadow bg-light'>
        <div className="container">
          <div className="text-center mb-4">
            <h2 className="fw-bold">Popular Courses</h2>
            <p className="text-muted">
              Master in-demand technologies with our comprehensive course offerings designed by industry experts.
            </p>
          </div>

          <Row>
            {courses.map((course) => (
              <Col md={4} className="mb-4" key={course.id}>
                <Card className="h-100 shadow-sm">
                  <div style={{ position: 'relative' }}>
                    <Card.Img variant="top" src={course.image} style={{ height: '200px', objectFit: 'cover' }} />
                    <Badge bg="primary" className="position-absolute top-0 start-0 m-2">
                      {course.category}
                    </Badge>
                    <Badge bg="warning" text="dark" className="position-absolute top-0 end-0 m-2">
                      {course.price}
                    </Badge>
                  </div>

                  <Card.Body>
                    <Card.Title>{course.title}</Card.Title>
                    <Card.Text className="text-muted">{course.description}</Card.Text>

                    <div className="d-flex justify-content-between small text-muted mb-2">
                      <span> {course.duration}</span>
                      <span> {course.students}</span>
                      <span> {course.rating}</span>
                    </div>

                    <div className="mb-3">
                      {course.skills.map((skill, i) => (
                        <Badge bg="light" text="dark" className="me-1 mb-1" key={i}>{skill}</Badge>
                      ))}
                      <Badge bg="light" text="dark">+2 more</Badge>
                    </div>

                    <Button variant="primary" className="w-100">View Details</Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>

          <div className="text-center">
            <Button variant="primary">View All Courses</Button>
          </div>
        </div>

      </section>


      {/* Latest News & Updates */}
      <section className="py-5 bg-light text-center">
        <div className="container">
          <h2 className="fw-bold mb-2">Latest News & Updates</h2>
          <p className="mb-5 text-muted">
            Stay updated with the latest technology trends, course announcements, and success stories.
          </p>

          <div className="row g-4 justify-content-center">
            {newsItems.map((item, index) => (
              <div className="col-md-6 col-lg-4" key={index}>
                <div className="card h-100 shadow-sm border-0">
                  <Image
                    src={item.image}
                    width={600}
                    height={300}
                    alt={item.title}
                    className="card-img-top"
                    style={{ objectFit: 'cover', height: '200px' }}
                  />
                  <div className="card-body text-start">
                    <div className="d-flex align-items-center gap-2 mb-2">
                      <span className="badge bg-primary">{item.tag}</span>
                      <small className="text-muted">
                        <i className="bi bi-calendar-event me-1" />
                        {item.date}
                      </small>
                    </div>
                    <h5 className="fw-bold">{item.title}</h5>
                    <p className="text-muted">{item.description}</p>
                    <Link href={item.link} className="text-primary fw-semibold text-decoration-none">
                      Read More <i className="bi bi-arrow-right" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5">
            <Link href="/news" className="btn btn-primary fw-semibold">
              View All News
            </Link>
          </div>
        </div>
      </section>




    </>
  )
}

export default page
