'use client';
import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/autoplay';
import 'swiper/css/pagination';





// slidesPerView
const services = [
  {
    img: "https://softbenz.com/media/services/Website_developlent.svg",
    title: "Website Development",
    desc: "Highly functional & visually appealing website designed to meet your need."
  },
  {
    img: "https://softbenz.com/media/services/App_Development.svg",
    title: "App Development",
    desc: "Innovative and user-friendly mobile application designed to engage users."
  },
  {
    img: "https://softbenz.com/media/services/Programmer-amico.svg",
    title: "System/Software Development",
    desc: "System/software developed according to your business needs."
  },
  {
    img: "https://softbenz.com/media/services/UI_UX.svg",
    title: "UI/UX",
    desc: "Design eye-catching UI/UX interfaces for effortless user interaction."
  },
  {
    img: "https://softbenz.com/media/services/SEO_analytics_team-amico.svg",
    title: "SEO Optimization",
    desc: "Improve visibility with smart SEO strategies tailored for you."
  },
  {
    img: "https://softbenz.com/media/services/Mobile_Marketing-pana.svg",
    title: "Digital Marketing",
    desc: "Marketing that connects your brand with the right audience."
  },
  {
    img: "https://softbenz.com/media/design/Website_Creator-pana.svg",
    title: "Custom Web Design",
    desc: "Tailored website designs to match your brand identity."
  },
  {
    img: "https://softbenz.com/media/content-marketing/Blog_post-bro.svg",
    title: "Content Marketing",
    desc: "Engaging content strategies to boost your business growth."
  },
];
function page() {
  return (
    <>

      {/* services */}
      <section className='mt-5'>
        <h2 className='fw-bold text-center top-3 mt-3'>Our Services</h2>
        <h5 className='text-center mt-3'>Exceptional Services For Your Business Growth</h5>
 <h6 className="text-center fw-bold mb-4 mt-3">
                    Discover our wide range of digital solutions to enhance your online presence.
                </h6>

        <div className="container text-center  service-card">
          {/* Desktop grid view */}
          <div className="d-none d-lg-block ">
            <div className="row gy-4">
              {services.map((item, index) => (
                <div className="col-lg-3 text-center service-card" key={index}>
                  <img className='service img-fluid' src={item.img} alt={item.title} />
                  <h4 className='fw-bold mt-2'>{item.title}</h4>
                  <p className='fs-5'>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Swiper view */}
          <div className="d-lg-none">
            <Swiper
              modules={[Autoplay, Pagination]}
              spaceBetween={20}
              slidesPerView={1}
              autoplay={{ delay: 2500, disableOnInteraction: false }}
              pagination={{ clickable: true }}
            >
              {services.map((item, index) => (
                <SwiperSlide key={index}>
                  <div className="text-center px-4">
                    <img className='service img-fluid' src={item.img} alt={item.title} />
                    <h4 className='fw-bold mt-3'>{item.title}</h4>
                    <p className='fs-6'>{item.desc}</p>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </section>



    </>
  )
}

export default page
