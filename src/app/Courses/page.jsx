"use client";
import React from 'react'
import Image from 'next/image';
import { Row, Col, Card, Button, Badge } from 'react-bootstrap'
import courses from '../courses';




function page() {

    const stats = [
        { value: '50+', label: 'Total Courses' },
        { value: '5000+', label: 'Students Enrolled' },
        { value: '25+', label: 'Expert Instructors' },
        { value: '95%', label: 'Job Placement' },
    ];

    const categories = [
        'All Courses',
        'Web Development',
        'Mobile Development',
        'Data Science',
        'DevOps',
        'Cybersecurity',
        'Digital Marketing',
    ];

    // All courses
    // const course = [
    //     {
    //         id: 1,
    //         title: "Full Stack Web Development",
    //         tag: "web",
    //         duration: "6 months",
    //         students: 245,
    //         rating: 4.9,
    //         price: 45000,
    //         skills: ["HTML & CSS", "MongoDB Database", "REST APIs"],
    //         img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
    //     },
    //     {
    //         id: 2,
    //         title: "React Native Mobile Development",
    //         tag: "mobile",
    //         duration: "4 months",
    //         students: 189,
    //         rating: 4.8,
    //         price: 38000,
    //         skills: ["React Native", "Expo", "Native APIs"],
    //         img: "https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
    //     },
    //     {
    //         id: 3,
    //         title: "Data Science & Analytics",
    //         tag: "data",
    //         duration: "8 months",
    //         students: 156,
    //         rating: 4.9,
    //         price: 55000,
    //         skills: ["Python Programming", "Machine Learning", "Data Visualization"],
    //         img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
    //     },
    //     {
    //         id: 4,
    //         title: "Digital Marketing Mastery",
    //         tag: "marketing",
    //         duration: "3 months",
    //         students: 203,
    //         rating: 4.7,
    //         price: 25000,
    //         skills: ["SEO & SEM", "Social Media Marketing", "Google Analytics"],
    //         img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
    //     },
    //     {
    //         id: 5,
    //         title: "DevOps & Cloud Computing",
    //         tag: "devops",
    //         duration: "5 months",
    //         students: 134,
    //         rating: 4.8,
    //         price: 42000,
    //         skills: ["AWS Cloud", "Docker & Kubernetes", "CI/CD Pipelines"],
    //         img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
    //     },
    //     {
    //         id: 6,
    //         title: "Cybersecurity Fundamentals",
    //         tag: "security",
    //         duration: "6 months",
    //         students: 98,
    //         rating: 4.9,
    //         price: 48000,
    //         skills: ["Ethical Hacking", "Network Security", "Penetration Testing"],
    //         img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
    //     },
    // ];


    return (
        <>
            <section style={{ marginTop: '100px' }}>
                <div className="container py-4">
                    {/* Search and Filter */}
                    <div className="d-flex flex-wrap gap-2 mb-4">
                        <div className="input-group" style={{ maxWidth: '300px' }}>
                            <span className="input-group-text bg-white border-end-0">
                                <i className="bi bi-search"></i>
                            </span>
                            <input
                                type="text"
                                className="form-control border-start-0"
                                placeholder="Search courses..."
                            />
                        </div>
                        {categories.map((cat, index) => (
                            <button
                                key={index}
                                className={`btn ${cat === 'Cybersecurity'
                                    ? 'btn-warning text-white'
                                    : 'btn-outline-secondary'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    {/* Stats */}
                    <div className=" container row text-center mt-5">
                        {stats.map((stat, index) => (
                            <div className="col-6 col-md-3  mb-3" key={index}>
                                <div className="bg-white shadow-sm p-4 rounded">
                                    <h4 className="text-primary fw-bold">{stat.value}</h4>
                                    <p className="mb-0 text-muted ">{stat.label}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>


            {/* All Courses */}
            <section>
                <div className="container py-5">
                    <h3>All Courses</h3>
                    <p>{courses.length} courses found</p>
                    <Row>
                        {courses.map((course) => (
                            <Col key={course.id} xs={12} sm={12} md={6} lg={4} className="mb-4">
                                <Card className="h-100">
                                    <div style={{ position: 'relative' }}>
                                        <Card.Img
                                            variant="top"
                                            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300"
                                            style={{ height: '180px', objectFit: 'cover' }}
                                        />
                                        <Badge
                                            bg="primary"
                                            style={{
                                                position: 'absolute',
                                                top: '10px',
                                                left: '10px',
                                                textTransform: 'capitalize',
                                            }}
                                        >
                                            {course.tag}
                                        </Badge>
                                        <Badge
                                            bg="warning"
                                            text="dark"
                                            style={{
                                                position: 'absolute',
                                                top: '10px',
                                                right: '10px',
                                            }}
                                        >
                                            Rs. {course.price.toLocaleString()}
                                        </Badge>
                                    </div>
                                    <Card.Body className="d-flex flex-column">
                                        <Card.Title>{course.title}</Card.Title>
                                        <Card.Text className="mb-2 text-muted">
                                            <small>
                                                {course.duration} | {course.students} students | ⭐ {course.rating}
                                            </small>
                                        </Card.Text>
                                        <div className="mb-2">
                                            {course.skills.slice(0, 2).map((skill, i) => (
                                                <Badge bg="secondary" key={i} className="me-1">
                                                    {skill}
                                                </Badge>
                                            ))}
                                            {course.skills.length > 2 && (
                                                <Badge bg="secondary">+{course.skills.length - 2} more</Badge>
                                            )}
                                        </div>
                                        <div className="mt-auto">
                                            <Button variant="primary">View Details</Button>
                                        </div>
                                    </Card.Body>
                                    
                                </Card>

                            </Col>
                            
                        ))}
                    </Row>
                </div>
            </section>



        </>
    )
}

export default page
66