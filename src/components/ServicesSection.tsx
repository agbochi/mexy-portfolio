import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Stethoscope,
  Activity,
  Shield,
  Users,
  Clock,
  HeartPulse,
  Microscope,
  Brain,
  Phone,
  Calendar
} from "lucide-react";
import { useScrollAnimation, useStaggeredAnimation } from "@/hooks/useScrollAnimation";

const ServicesSection = () => {
  const { elementRef: servicesRef, isVisible: servicesVisible } = useScrollAnimation();
  const { containerRef: servicesGridRef, visibleItems } = useStaggeredAnimation(6, 150);
  const services = [
    {
      icon: Stethoscope,
      title: "General Medicine",
      description: "Comprehensive primary care services including routine check-ups, health screenings, and preventive medicine.",
      features: ["Annual Physical Exams", "Health Risk Assessments", "Chronic Disease Management", "Preventive Care"]
    },
    {
      icon: Activity,
      title: "Diagnostic Services",
      description: "Advanced diagnostic capabilities using state-of-the-art medical technology and evidence-based protocols.",
      features: ["Laboratory Testing", "Diagnostic Imaging", "Cardiac Assessment", "Health Monitoring"]
    },
    {
      icon: Shield,
      title: "Preventive Medicine",
      description: "Proactive healthcare focused on disease prevention and health promotion through lifestyle medicine.",
      features: ["Vaccination Programs", "Health Education", "Lifestyle Counseling", "Risk Factor Modification"]
    },
    {
      icon: HeartPulse,
      title: "Emergency Care",
      description: "Immediate medical attention for urgent health conditions with rapid assessment and treatment.",
      features: ["Acute Care", "Emergency Consultation", "Urgent Medical Needs", "Critical Care Coordination"]
    },
    {
      icon: Brain,
      title: "Medical Consultation",
      description: "Expert medical advice and second opinions for complex health conditions and treatment planning.",
      features: ["Expert Consultation", "Treatment Planning", "Second Opinions", "Medical Guidance"]
    },
    {
      icon: Users,
      title: "Family Medicine",
      description: "Comprehensive healthcare for patients of all ages, from pediatrics to geriatrics.",
      features: ["Pediatric Care", "Adult Medicine", "Geriatric Care", "Family Health Planning"]
    }
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-br from-medical-teal-light/10 to-background">
      <div className="container mx-auto px-6">
        <div 
          ref={servicesRef}
          className={`text-center mb-16 transition-all duration-1000 ${
            servicesVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <Badge variant="secondary" className="mb-4 px-4 py-2">
            <Microscope className="w-4 h-4 mr-2" />
            Medical Services
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Comprehensive Healthcare Solutions
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Providing exceptional medical care through evidence-based practice, advanced diagnostic capabilities, 
            and personalized treatment plans tailored to each patient's unique needs.
          </p>
        </div>

        <div 
          ref={servicesGridRef}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
        >
          {services.map((service, index) => (
            <Card 
              key={index} 
              className={`group hover:shadow-medical transition-all duration-500 hover:-translate-y-2 bg-gradient-card border-border/50 ${
                visibleItems[index] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <div className="inline-flex items-center justify-center w-14 h-14 bg-primary/10 rounded-2xl group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                    <service.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground" />
                  </div>
                  <Badge variant="outline" className="text-xs">
                    Available
                  </Badge>
                </div>
                <CardTitle className="text-xl text-card-foreground group-hover:text-primary transition-colors">
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-card-foreground">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button variant="outline" size="sm" className="w-full group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all">
                  Learn More
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-primary p-8 md:p-12 rounded-3xl text-center text-white shadow-elegant">
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            Need Medical Consultation?
          </h3>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Schedule an appointment today for professional medical care and personalized treatment plans 
            designed to meet your specific health needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90">
              <Calendar className="w-5 h-5 mr-2" />
              Book Appointment
            </Button>
            <Button variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10">
              <Phone className="w-5 h-5 mr-2" />
              Emergency Contact
            </Button>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 pt-8 border-t border-white/20">
            <div className="text-center">
              <Clock className="w-8 h-8 mx-auto mb-2 text-white/80" />
              <div className="text-2xl font-bold">24/7</div>
              <div className="text-white/80 text-sm">Emergency Care</div>
            </div>
            <div className="text-center">
              <Users className="w-8 h-8 mx-auto mb-2 text-white/80" />
              <div className="text-2xl font-bold">500+</div>
              <div className="text-white/80 text-sm">Patients Served</div>
            </div>
            <div className="text-center">
              <Activity className="w-8 h-8 mx-auto mb-2 text-white/80" />
              <div className="text-2xl font-bold">98%</div>
              <div className="text-white/80 text-sm">Success Rate</div>
            </div>
            <div className="text-center">
              <Shield className="w-8 h-8 mx-auto mb-2 text-white/80" />
              <div className="text-2xl font-bold">5+</div>
              <div className="text-white/80 text-sm">Years Experience</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;