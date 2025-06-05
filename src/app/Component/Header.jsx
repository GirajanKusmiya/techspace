"use client"
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React, { useEffect } from 'react'

function Header() {
  const pathname = usePathname();
  useEffect(() => {
    const navLinks = document.querySelectorAll('.nav-link');
    const menu = document.getElementById('navbarNav');

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        if (menu.classList.contains('show')) {
          const bsCollapse = bootstrap.Collapse.getInstance(menu) || new bootstrap.Collapse(menu);
          bsCollapse.hide();
        }
      });
    });
  }, []);
  return (
    <>

      {/* <header>
        <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
          <div className="container">
            <Link className="navbar-brand fw-bold" href="/">
              <span className="text-primary">Tech Space Nepal</span>
            </Link>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarNav"
              aria-controls="navbarNav"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>

            <div className="collapse navbar-collapse" id="navbarNav">
              <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
                <li className="nav-item">
                  <Link className="nav-link" href="/">Home</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" href="/About">About</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" href="/Courses">Courses</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" href="/Docter">Docter</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" href="/News">News</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" href="/Contact">Contact</Link>
                </li>
               
              </ul>
            </div>
          </div>
        </nav>
      </header> */}
      <header>
        <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm py-2">
          <div className="container">
            <Link className="navbar-brand fw-bold" href="/">
              <span className="text-primary">Tech Space Nepal</span>
            </Link>

            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarNav"
              aria-controls="navbarNav"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>

            <div className="collapse navbar-collapse" id="navbarNav">
              <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
                <li className="nav-item mx-3">
                  <Link
                    className={`nav-link ${pathname === '/' ? 'text-decoration-underline fw-bold' : ''}`}
                    href="/"
                  >
                    Home
                  </Link>
                </li>
                <li className="nav-item mx-3">
                  <Link
                    className={`nav-link ${pathname === '/About' ? 'text-decoration-underline fw-bold' : ''}`}
                    href="/About"
                  >
                    About
                  </Link>
                </li>
                <li className="nav-item mx-3">
                  <Link
                    className={`nav-link ${pathname === '/Courses' ? 'text-decoration-underline fw-bold' : ''}`}
                    href="/Courses"
                  >
                 All   Courses
                  </Link>
                </li>

                <li className="nav-item mx-3">
                  <Link
                    className={`nav-link ${pathname === '/Service' ? 'text-decoration-underline fw-bold' : ''}`}
                    href="/Service"
                  >
                    Service
                  </Link>
                </li>


                <li className="nav-item mx-3">
                  <Link
                    className={`nav-link ${pathname === '/Contact' ? 'text-decoration-underline fw-bold' : ''}`}
                    href="/Contact"
                  >
                    Contact
                  </Link>
                </li>


              </ul>
            </div>
          </div>
        </nav>
      </header>



    </>
  )
}

export default Header
