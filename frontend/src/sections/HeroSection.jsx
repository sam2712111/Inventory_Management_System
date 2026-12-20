import { useEffect } from "react";

import gsap from "gsap";

import {
  GraduationCap,
  User,
  Wallet,
  TrendingUp
} from "lucide-react";

import "./HeroSection.css";

const HeroSection = () => {

  useEffect(() => {

    gsap.set(".dashboard-card", {
      opacity: 1,
      scale: 1
    });

    gsap.set(".mini-card", {
      opacity: 1,
      y: 0
    });

    const tl = gsap.timeline();

    tl.from(".hero-badge", {
      y: 30,
      opacity: 0,
      duration: 0.8
    })

    .from(".hero-title span", {
      y: 80,
      opacity: 0,
      stagger: 0.12,
      duration: 1
    }, "-=0.4")

    .from(".hero-description", {
      y: 30,
      opacity: 0,
      duration: 0.8
    }, "-=0.6")

    .from(".hero-buttons button", {
      y: 20,
      opacity: 0,
      stagger: 0.2,
      duration: 0.7
    }, "-=0.5")

    .from(".dashboard-card", {
      scale: 0.9,
      opacity: 0,
      duration: 1
    }, "-=0.8")

    .from(".mini-card", {
      y: 30,
      opacity: 0,
      stagger: 0.15,
      duration: 0.6
    }, "-=0.5");

  }, []);

  return (

    <section className="hero-section">

      <div className="hero-gradient"></div>

      <div className="hero-grid"></div>

      <div className="hero-container">

        {/* LEFT */}

        <div className="hero-left">

          <div className="hero-badge">
            Smart Education Platform
          </div>

          <h1 className="hero-title">

            <span>Modern Institution</span>

            <span className="green-text">
              Management System
            </span>

          </h1>

          <p className="hero-description">

            A centralized digital platform designed to simplify
            academic operations, student management,
            finance tracking, attendance, examinations
            and institutional analytics.

          </p>

          <div className="hero-buttons">

            <a href="/courses">

              <button className="primary-btn">

                <GraduationCap size={18} />

                Explore Courses

              </button>

            </a>

            <a href="http://localhost:5000/admin/login">

              <button className="secondary-btn">

                <User size={18} />

                Login Panel

              </button>

            </a>

          </div>

        </div>

        {/* RIGHT */}

        <div className="hero-right">

          <div className="dashboard-card">

            <div className="dashboard-top">

              <h3>IMS Dashboard</h3>

              <span>Live System</span>

            </div>

            <div className="dashboard-grid">

              <div className="mini-card">

                <div className="icon-box">
                  <User />
                </div>

                <div>
                  <h2>1200+</h2>
                  <p>Students</p>
                </div>

              </div>

              <div className="mini-card">

                <div className="icon-box">
                  <User />
                </div>

                <div>
                  <h2>85+</h2>
                  <p>Teachers</p>
                </div>

              </div>

              <div className="mini-card">

                <div className="icon-box">
                  <Wallet />
                </div>

                <div>
                  <h2>98%</h2>
                  <p>Fee Collection</p>
                </div>

              </div>

              <div className="mini-card">

                <div className="icon-box">
                  <TrendingUp />
                </div>

                <div>
                  <h2>92%</h2>
                  <p>Attendance</p>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

      <div className="scroll-down">

        <span>SCROLL DOWN</span>

        <div className="mouse"></div>

      </div>

    </section>
  );
};

export default HeroSection;