import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Mail, Phone, MapPin, Leaf, Hammer, Scissors, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

/**
 * Modern Organic Minimalism Design
 * - Warm earthy palette (forest green #2D5016, terracotta #C85A3A, sage #9CAF88)
 * - Asymmetric layouts with generous whitespace
 * - Elegant typography (Playfair Display + Poppins)
 * - Smooth animations and natural interactions
 */

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const [beforeAfterSlider, setBeforeAfterSlider] = useState<{ [key: number]: number }>({
    1: 50,
    2: 50
  });

  const beforeAfterProjects = [
    {
      id: 1,
      title: "Side Yard Transformation",
      before: "/manus-storage/601844335_122108511939161748_1046800187457277787_n.jpg",
      after: "/manus-storage/603914981_122108511957161748_2005798188627644136_n.jpg",
      category: "Yard Maintenance",
      description: "Complete cleanup and organization of a neglected side yard space"
    },
    {
      id: 2,
      title: "Front Yard Landscape Design",
      before: "/manus-storage/605153350_122108511945161748_1069371217366651796_n.jpg",
      after: "/manus-storage/606868275_122110270755161748_5308952262128963580_n.jpg",
      category: "Landscape Design",
      description: "Professional front yard transformation with improved plantings and layout"
    }
  ];

  const portfolioProjects = [
    {
      id: 3,
      title: "Modern Patio & Hardscape",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663451626782/VprXtdbQnHvUS7tnoKn5Jz/hero-patio-PSGq2CzXbVQAdETfF28mvv.webp",
      category: "Hardscape",
      description: "Premium stone patio with integrated seating and retaining walls"
    },
    {
      id: 4,
      title: "Garden Transformation",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663451626782/VprXtdbQnHvUS7tnoKn5Jz/garden-transformation-kXUCKg4qQsbTgD3NrwTdc3.webp",
      category: "Landscape Design",
      description: "Complete garden makeover with layered plantings and pathways"
    },
    {
      id: 5,
      title: "Retaining Wall Installation",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663451626782/VprXtdbQnHvUS7tnoKn5Jz/retaining-wall-VuDzcfS6WmLbMLN6Vaoty3.webp",
      category: "Hardscape",
      description: "Expert retaining wall design and installation"
    },
    {
      id: 6,
      title: "Complete Landscape Design",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663451626782/VprXtdbQnHvUS7tnoKn5Jz/landscape-design-X2sL2Y5ouztRooyN3EJ3vr.webp",
      category: "Landscape Design",
      description: "Comprehensive yard transformation with thoughtful planning"
    }
  ];

  const services = [
    {
      icon: Hammer,
      title: "Landscape & Hardscape",
      description: "Custom landscape designs, patios, retaining walls, and garden transformations tailored to your vision.",
      features: ["Custom Design", "Patio Installation", "Retaining Walls", "Garden Transformations"]
    },
    {
      icon: Scissors,
      title: "Yard Maintenance",
      description: "Regular lawn care, edging, seasonal cleanups, and ongoing property maintenance.",
      features: ["Lawn Mowing", "Edging", "Seasonal Cleanups", "Regular Maintenance"]
    },
    {
      icon: Leaf,
      title: "Landscape Consultation",
      description: "Expert guidance on design, plant selection, and landscape planning for your property.",
      features: ["Design Consultation", "Plant Selection", "Site Analysis", "Project Planning"]
    }
  ];

  const handleSliderChange = (projectId: number, value: number) => {
    setBeforeAfterSlider(prev => ({
      ...prev,
      [projectId]: value
    }));
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <Leaf className="w-6 h-6 text-accent" />
            <span className="text-xl font-bold text-foreground">The Landscape Group</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#services" className="text-foreground hover:text-accent transition-colors">Services</a>
            <a href="#portfolio" className="text-foreground hover:text-accent transition-colors">Portfolio</a>
            <a href="#contact" className="text-foreground hover:text-accent transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 items-center min-h-screen">
          {/* Image - Left side */}
          <div className="relative h-96 lg:h-screen order-2 lg:order-1">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663451626782/VprXtdbQnHvUS7tnoKn5Jz/hero-patio-PSGq2CzXbVQAdETfF28mvv.webp"
              alt="Premium landscape design"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-transparent opacity-40"></div>
          </div>

          {/* Content - Right side */}
          <div className="order-1 lg:order-2 px-6 md:px-12 py-12 lg:py-0 flex flex-col justify-center">
            <div className="space-y-6">
              <div className="space-y-3">
                <p className="text-accent font-semibold text-sm tracking-widest uppercase">Welcome to</p>
                <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight">
                  The Landscape Group
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground font-light">
                  Family-owned landscaping and hardscaping excellence serving Vancouver, WA and Portland, OR
                </p>
              </div>

              <p className="text-base md:text-lg text-foreground leading-relaxed max-w-lg">
                Transform your outdoor space with custom landscape designs, expert hardscaping, and meticulous maintenance. We bring your vision to life with craftsmanship and attention to detail.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button
                  size="lg"
                  className="bg-accent hover:bg-accent/90 text-white font-semibold"
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Get a Quote
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-foreground text-foreground hover:bg-foreground hover:text-background"
                  onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  View Our Work
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-b from-transparent to-background"></div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 md:py-32 bg-background">
        <div className="container">
          <div className="max-w-3xl mb-16">
            <p className="text-accent font-semibold text-sm tracking-widest uppercase mb-3">Our Services</p>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Expert Landscaping Solutions
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              From initial design consultation to ongoing maintenance, we provide comprehensive landscaping services tailored to your property's unique needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card
                  key={index}
                  className="p-8 border border-border hover:border-accent transition-all duration-300 hover:shadow-lg group"
                >
                  <div className="mb-6">
                    <div className="w-14 h-14 rounded-lg bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                      <Icon className="w-7 h-7 text-accent" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-3">{service.title}</h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-foreground">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Before & After Section */}
      <section className="py-20 md:py-32 bg-muted/20">
        <div className="container">
          <div className="max-w-3xl mb-16">
            <p className="text-accent font-semibold text-sm tracking-widest uppercase mb-3">Real Results</p>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Before & After Transformations
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              See the dramatic transformations we've created for our clients. Drag the slider to compare before and after photos.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {beforeAfterProjects.map((project) => (
              <div key={project.id} className="space-y-4">
                <div className="relative h-96 overflow-hidden rounded-lg border border-border group">
                  {/* Before image */}
                  <img
                    src={project.before}
                    alt={`${project.title} - Before`}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  
                  {/* After image with clip-path */}
                  <div
                    className="absolute inset-0 w-full h-full overflow-hidden"
                    style={{
                      clipPath: `inset(0 ${100 - (beforeAfterSlider[project.id] || 50)}% 0 0)`
                    }}
                  >
                    <img
                      src={project.after}
                      alt={`${project.title} - After`}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Slider handle */}
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={beforeAfterSlider[project.id] || 50}
                    onChange={(e) => handleSliderChange(project.id, parseInt(e.target.value))}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-col-resize z-10"
                    aria-label={`${project.title} before/after slider`}
                  />

                  {/* Visual slider line */}
                  <div
                    className="absolute top-0 bottom-0 w-1 bg-white shadow-lg"
                    style={{
                      left: `${beforeAfterSlider[project.id] || 50}%`,
                      pointerEvents: 'none'
                    }}
                  >
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-full p-2 shadow-lg">
                      <ChevronLeft className="w-4 h-4 text-foreground inline" />
                      <ChevronRight className="w-4 h-4 text-foreground inline" />
                    </div>
                  </div>

                  {/* Labels */}
                  <div className="absolute top-4 left-4 bg-black/50 text-white px-3 py-1 rounded text-sm font-semibold">
                    BEFORE
                  </div>
                  <div className="absolute top-4 right-4 bg-black/50 text-white px-3 py-1 rounded text-sm font-semibold">
                    AFTER
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-accent text-sm font-semibold">{project.category}</p>
                  <h3 className="text-2xl font-bold text-foreground">{project.title}</h3>
                  <p className="text-muted-foreground">{project.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 md:py-32 bg-background">
        <div className="container">
          <div className="max-w-3xl mb-16">
            <p className="text-accent font-semibold text-sm tracking-widest uppercase mb-3">Our Work</p>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Additional Projects
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Browse our portfolio of completed landscape and hardscape projects that showcase our expertise and attention to detail.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolioProjects.map((project) => (
              <div
                key={project.id}
                className="group cursor-pointer overflow-hidden rounded-lg border border-border hover:border-accent transition-all duration-300"
                onClick={() => setSelectedProject(selectedProject === project.id ? null : project.id)}
              >
                <div className="relative h-64 overflow-hidden bg-muted">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <div>
                      <p className="text-accent text-sm font-semibold mb-1">{project.category}</p>
                      <h3 className="text-white text-lg font-bold">{project.title}</h3>
                    </div>
                  </div>
                </div>
                {selectedProject === project.id && (
                  <div className="p-6 bg-background border-t border-border animate-in fade-in duration-300">
                    <p className="text-muted-foreground">{project.description}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 md:py-32 bg-background">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-16">
              <p className="text-accent font-semibold text-sm tracking-widest uppercase mb-3">Get in Touch</p>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Ready to Transform Your Landscape?
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Contact us today for a free consultation. We're here to answer your questions and discuss your landscaping needs.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              <Card className="p-8 border border-border text-center hover:border-accent transition-colors">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                  <Phone className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-bold text-foreground mb-2">Phone</h3>
                <a href="tel:3607720651" className="text-accent hover:underline">
                  (360) 772-0651
                </a>
              </Card>

              <Card className="p-8 border border-border text-center hover:border-accent transition-colors">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-bold text-foreground mb-2">Email</h3>
                <a href="mailto:mylandscapeservices@icloud.com" className="text-accent hover:underline break-all">
                  mylandscapeservices@icloud.com
                </a>
              </Card>

              <Card className="p-8 border border-border text-center hover:border-accent transition-colors">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-bold text-foreground mb-2">Service Area</h3>
                <p className="text-muted-foreground">
                  Vancouver, WA & Portland, OR
                </p>
              </Card>
            </div>

            <div className="bg-muted/30 border border-border rounded-lg p-8 md:p-12 text-center">
              <h3 className="text-2xl font-bold text-foreground mb-4">Let's Get Started</h3>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Whether you're looking for a complete landscape transformation or regular maintenance services, we're ready to help. Call us today for a free consultation.
              </p>
              <Button
                size="lg"
                className="bg-accent hover:bg-accent/90 text-white font-semibold"
                onClick={() => window.location.href = 'tel:3607720651'}
              >
                Call Now
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-12 border-t border-border">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Leaf className="w-5 h-5" />
                <span className="font-bold">The Landscape Group</span>
              </div>
              <p className="text-background/80 text-sm leading-relaxed">
                Family-owned landscaping and hardscaping company serving Vancouver, WA and Portland, OR with excellence and craftsmanship.
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#services" className="text-background/80 hover:text-background transition-colors">Services</a></li>
                <li><a href="#portfolio" className="text-background/80 hover:text-background transition-colors">Portfolio</a></li>
                <li><a href="#contact" className="text-background/80 hover:text-background transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Contact Info</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="tel:3607720651" className="text-background/80 hover:text-background transition-colors">(360) 772-0651</a></li>
                <li><a href="mailto:mylandscapeservices@icloud.com" className="text-background/80 hover:text-background transition-colors break-all">mylandscapeservices@icloud.com</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-background/20 pt-8 text-center text-sm text-background/80">
            <p>&copy; 2026 The Landscape Group. All rights reserved. | Vancouver, WA & Portland, OR</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
