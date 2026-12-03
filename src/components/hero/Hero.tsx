import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import "./Hero.css";

const solutions = [
  { title: "AI automation", description: "Automate everyday workflows with AI", href: "/services/artificial-intelligence" },
  { title: "Computer vision", description: "From camera streams to actionable insights", href: "/services/computer-vision" },
  { title: "Robotics & automation", description: "Connected machines. Coordinated operations.", href: "/services/robotics" },
];

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="nx-hero-hero">
      <div className="nx-hero-feature">
        <div className="nx-hero-visual">
          <Image
            src="/images/hero/datacenter-photo.jpg"
            alt="Server racks and network equipment in a data center"
            fill
            loading="eager"
            fetchPriority="high"
            quality={65}
            sizes="(max-width: 767px) 100vw, 70vw"
            className="nx-hero-image"
          />
        </div>
        <div className="nx-hero-container">
          <div className="nx-hero-content">
            <p className="nx-hero-eyebrow">NUOVX</p>
            <h1 id="hero-title" className="nx-hero-title">
              We build intelligent systems.
            </h1>
            <p className="nx-hero-description">
              We focus on robotics, AI automation, artificial intelligence, and machine learning.
            </p>
            <div className="nx-hero-actions">
              <Link href="/services" className="nx-hero-primary">Explore solutions</Link>
              <Link href="/contact" className="nx-hero-secondary">
                Talk to our team <ChevronRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
      <nav aria-label="Explore solutions" className="nx-hero-solutions">
        <div className="nx-hero-solutionGrid">
          {solutions.map((solution) => (
            <Link key={solution.title} href={solution.href} className="nx-hero-solution">
              <div>
                <h2>{solution.title}</h2>
                <p>{solution.description}</p>
              </div>
              <ChevronRight size={20} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </nav>
    </section>
  );
}

export default Hero;
