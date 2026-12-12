import { Link } from "react-router-dom";
import { Target, Eye, Heart, Users } from "lucide-react";
import SectionHeader from "../components/common/SectionHeader/SectionHeader";
import "./About.css";

const About = () => {
  const values = [
    {
      icon: Target,
      title: "Our Mission",
      description:
        "To simplify property discovery in Nigeria by connecting people with verified homes that match their lifestyle and budget.",
    },
    {
      icon: Eye,
      title: "Our Vision",
      description:
        "To become the most trusted and user-friendly platform for finding homes across Nigeria.",
    },
    {
      icon: Heart,
      title: "Our Values",
      description:
        "Transparency, accuracy, and putting the needs of home seekers first in everything we do.",
    },
    {
      icon: Users,
      title: "Our Community",
      description:
        "Building a network of happy clients, reliable agents, and quality property listings.",
    },
  ];

  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="container">
          <SectionHeader
            subtitle="ABOUT HOMEFINDER"
            title="Making Home Discovery Simple Across Nigeria"
            description="HomeFinder was built to help people find comfortable and affordable places to live without the usual stress of property hunting."
          />
        </div>
      </section>

      <section className="about-story section-padding">
        <div className="container about-story-grid">
          <div className="about-story-image">
            <img
              src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80"
              alt="Modern home interior"
            />
          </div>
          <div className="about-story-text">
            <span className="section-subtitle">OUR STORY</span>
            <h2 className="section-title">Built for Nigerians Looking for Home</h2>
            <p>
              Finding a home in Nigeria can be time-consuming and overwhelming.
              HomeFinder brings property listings, clear information, and
              inspection requests into one place so you can focus on what
              matters — finding a place that feels right.
            </p>
            <p>
              Whether you&apos;re looking for a self-contain in Yaba, a mini
              flat in Ikeja, or a family home in Lekki, we help you browse,
              compare, and take the next step with confidence.
            </p>
            <Link to="/properties" className="btn btn-primary">
              Explore Properties
            </Link>
          </div>
        </div>
      </section>

      <section className="about-values section-padding">
        <div className="container">
          <SectionHeader
            subtitle="WHAT DRIVES US"
            title="Our Core Values"
            description="The principles that guide how we build and serve our community."
          />
          <div className="values-grid">
            {values.map((item) => (
              <div key={item.title} className="value-card">
                <div className="value-icon">
                  <item.icon size={26} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="about-stats section-padding">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <strong>1,200+</strong>
              <span>Properties Listed</span>
            </div>
            <div className="stat-item">
              <strong>50+</strong>
              <span>Locations Covered</span>
            </div>
            <div className="stat-item">
              <strong>500+</strong>
              <span>Happy Clients</span>
            </div>
            <div className="stat-item">
              <strong>100+</strong>
              <span>Trusted Agents</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
