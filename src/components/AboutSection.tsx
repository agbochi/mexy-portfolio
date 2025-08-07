import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { 
  GraduationCap, 
  Brain, 
  Clock, 
  Users, 
  Award, 
  BookOpen,
  Microscope,
  HeartHandshake
} from "lucide-react";
import { useScrollAnimation, useStaggeredAnimation } from "@/hooks/useScrollAnimation";

const AboutSection = () => {
  const { elementRef: aboutRef, isVisible: aboutVisible } = useScrollAnimation();
  const { containerRef: qualitiesRef, visibleItems } = useStaggeredAnimation(4, 200);
  const qualities = [
    {
      icon: Brain,
      title: "Highly Knowledgeable",
      description: "Extensive medical knowledge with specialization in evidence-based practice and clinical research"
    },
    {
      icon: Clock,
      title: "Dedicated & Hardworking",
      description: "Committed to excellence with unwavering dedication to patient care and professional development"
    },
    {
      icon: BookOpen,
      title: "Quick Learner",
      description: "Rapidly adapts to new medical advances and continuously updates clinical skills and knowledge"
    },
    {
      icon: HeartHandshake,
      title: "Compassionate Care",
      description: "Provides empathetic, patient-centered care with focus on healing and comfort"
    }
  ];

  const credentials = [
    "Doctor of Medicine (M.D.)",
    "Board Certified Physician",
    "Licensed Medical Practitioner",
    "Clinical Excellence Certification",
    "Advanced Life Support (ALS) Certified",
    "Medical Ethics & Patient Safety"
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-background to-medical-teal-light/20">
      <div className="container mx-auto px-6">
        <div 
          ref={aboutRef}
          className={`text-center mb-16 transition-all duration-1000 ${
            aboutVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <Badge variant="secondary" className="mb-4 px-4 py-2">
            <GraduationCap className="w-4 h-4 mr-2" />
            About Dr. Emeka
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Excellence in Medical Practice
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Dr. Agbo Emeka Ede is a distinguished physician known for his clinical expertise, 
            compassionate patient care, and commitment to advancing medical knowledge through 
            continuous learning and evidence-based practice.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Professional Image */}
          <div className="relative">
            <div className="bg-gradient-card p-8 rounded-3xl shadow-elegant">
              <img
                src="/lovable-uploads/dc666a37-fe70-443c-8a59-619a304d8590.png"
                alt="Dr. Agbo Emeka Ede - Professional Portrait"
                className="w-full h-auto rounded-2xl"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground p-6 rounded-2xl shadow-medical">
              <Award className="w-8 h-8" />
            </div>
          </div>

          {/* Credentials */}
          <div className="space-y-8">
            <div>
              <h3 className="text-3xl font-bold text-foreground mb-6 flex items-center">
                <Microscope className="w-8 h-8 text-primary mr-3" />
                Medical Credentials
              </h3>
              <div className="grid gap-3">
                {credentials.map((credential, index) => (
                  <div key={index} className="flex items-center p-4 bg-card rounded-xl border border-border/50 hover:shadow-card-medical transition-all duration-300">
                    <div className="w-2 h-2 bg-primary rounded-full mr-4"></div>
                    <span className="text-card-foreground font-medium">{credential}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-gradient-primary p-6 rounded-2xl text-white">
              <h4 className="text-xl font-semibold mb-3">Professional Philosophy</h4>
              <p className="leading-relaxed">
                "Medicine is not just about treating diseases; it's about healing people, 
                providing hope, and making a meaningful difference in lives through compassionate, 
                evidence-based care."
              </p>
            </div>
          </div>
        </div>

        {/* Core Qualities */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {qualities.map((quality, index) => (
            <Card key={index} className="group hover:shadow-medical transition-all duration-500 hover:-translate-y-2 bg-gradient-card border-border/50">
              <CardContent className="p-6 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-2xl mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                  <quality.icon className="w-8 h-8 text-primary group-hover:text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold text-card-foreground mb-3">
                  {quality.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {quality.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;