import { Button } from "@/components/ui/button";
import { Stethoscope, Award, Users, Heart, ArrowRight } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import AnimatedCounter from "@/components/AnimatedCounter";

const HeroSection = () => {
  const { elementRef: heroRef, isVisible: heroVisible } = useScrollAnimation({ delay: 200 });
  const { elementRef: statsRef, isVisible: statsVisible } = useScrollAnimation({ delay: 400 });
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center bg-gradient-hero overflow-hidden">
      {/* Enhanced Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-64 h-64 bg-primary rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-medical-blue rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: "1s" }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-medical-teal rounded-full blur-2xl animate-pulse-slow" style={{ animationDelay: "2s" }}></div>
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div 
            ref={heroRef}
            className={`space-y-8 transition-all duration-1000 ${
              heroVisible ? "animate-fade-in opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-6xl font-bold text-white leading-tight hover:scale-105 transition-transform duration-500 cursor-default">
                Dr. Agbo
                <span className="bg-gradient-to-r from-medical-teal-light to-white bg-clip-text text-transparent">
                  {" "}Emeka Ede
                </span>
              </h1>
              <div className="flex items-center gap-3 text-xl md:text-2xl text-medical-teal-light group cursor-default">
                <Stethoscope className="w-6 h-6 group-hover:rotate-12 transition-transform duration-300" />
                <span className="group-hover:text-white transition-colors duration-300">Doctor of Medicine (M.D.)</span>
              </div>
            </div>
            
            <p className="text-lg md:text-xl text-white/90 leading-relaxed max-w-2xl hover:text-white transition-colors duration-300">
              A dedicated physician committed to providing exceptional patient care through evidence-based medicine, continuous learning, and compassionate healing. Specialized in delivering comprehensive healthcare solutions with a focus on preventive medicine and patient education.
            </p>
            
            {/* Animated Stats */}
            <div 
              ref={statsRef}
              className={`grid grid-cols-3 gap-6 pt-6 transition-all duration-1000 delay-500 ${
                statsVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              <div className="text-center group cursor-default hover:scale-110 transition-transform duration-300">
                <div className="text-3xl md:text-4xl font-bold text-white">
                  <AnimatedCounter end={3000} suffix="+" />
                </div>
                <div className="text-medical-teal-light text-sm group-hover:text-white transition-colors duration-300">Patients Treated</div>
              </div>
              <div className="text-center group cursor-default hover:scale-110 transition-transform duration-300">
                <div className="text-3xl md:text-4xl font-bold text-white">
                  <AnimatedCounter end={8} suffix="+" />
                </div>
                <div className="text-medical-teal-light text-sm group-hover:text-white transition-colors duration-300">Years Experience</div>
              </div>
              <div className="text-center group cursor-default hover:scale-110 transition-transform duration-300">
                <div className="text-3xl md:text-4xl font-bold text-white">
                  <AnimatedCounter end={98} suffix="%" />
                </div>
                <div className="text-medical-teal-light text-sm group-hover:text-white transition-colors duration-300">Patient Satisfaction</div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90 shadow-elegant hover:shadow-medical transition-all duration-300 hover:scale-105 group">
                <Users className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform duration-300" />
                Schedule Consultation
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
              </Button>
              <Button size="lg" className="bg-white text-primary hover:bg-white/90 shadow-elegant hover:shadow-medical transition-all duration-300 hover:scale-105 group">
                <Award className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform duration-300" />
                View Credentials
              </Button>
            </div>
          </div>
          
          {/* Enhanced Image */}
          <div className="relative animate-slide-up hover:scale-105 transition-transform duration-700">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-primary rounded-3xl transform rotate-6 opacity-20 group-hover:rotate-3 transition-transform duration-500"></div>
              <div className="relative bg-white p-2 rounded-3xl shadow-elegant hover:shadow-medical transition-all duration-500 group">
                <img
                  src="/lovable-uploads/dc666a37-fe70-443c-8a59-619a304d8590.png"
                  alt="Dr. Agbo Emeka Ede - Medical Doctor"
                  className="w-full h-auto rounded-2xl object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              
              {/* Enhanced Floating Elements */}
              <div className="absolute -top-6 -right-6 bg-white/90 backdrop-blur-sm p-4 rounded-2xl shadow-medical animate-pulse-slow hover:scale-110 transition-transform duration-300 cursor-pointer">
                <Heart className="w-8 h-8 text-primary hover:text-red-500 transition-colors duration-300" />
              </div>
              
              <div className="absolute -bottom-6 -left-6 bg-white/90 backdrop-blur-sm p-4 rounded-2xl shadow-medical animate-pulse-slow hover:scale-110 transition-transform duration-300 cursor-pointer" style={{ animationDelay: "1s" }}>
                <Stethoscope className="w-8 h-8 text-primary hover:rotate-12 transition-transform duration-300" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;