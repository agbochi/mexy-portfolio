import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Calendar,
  Send,
  Stethoscope,
  Shield
} from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const ContactSection = () => {
  const { elementRef: contactRef, isVisible: contactVisible } = useScrollAnimation();
  const contactInfo = [
    {
      icon: Phone,
      title: "Emergency Line",
      value: "+234 (0) 123 456 7890",
      description: "24/7 Emergency Medical Services"
    },
    {
      icon: Mail,
      title: "Email Consultation",
      value: "dr.emeka@medicalpractice.com",
      description: "Professional Medical Inquiries"
    },
    {
      icon: MapPin,
      title: "Clinic Location",
      value: "123 Medical Center Drive, Lagos, Nigeria",
      description: "Primary Practice Location"
    },
    {
      icon: Clock,
      title: "Office Hours",
      value: "Mon-Fri: 8AM-6PM, Sat: 9AM-2PM",
      description: "Regular Consultation Hours"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-background to-medical-blue-light/20">
      <div className="container mx-auto px-6">
        <div 
          ref={contactRef}
          className={`text-center mb-16 transition-all duration-1000 ${
            contactVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <Badge variant="secondary" className="mb-4 px-4 py-2">
            <Stethoscope className="w-4 h-4 mr-2" />
            Get In Touch
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Schedule Your Consultation
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Connect with Dr. Agbo Emeka Ede for professional medical consultation, 
            appointment scheduling, or emergency medical services. Your health is our priority.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-gradient-primary p-8 rounded-3xl text-white">
              <div className="flex items-center mb-6">
                <Shield className="w-8 h-8 mr-3" />
                <h3 className="text-2xl font-bold">Dr. Emeka Ede</h3>
              </div>
              <p className="text-white/90 leading-relaxed mb-6">
                Board-certified physician providing comprehensive medical care with 
                a commitment to excellence, compassion, and evidence-based practice.
              </p>
              <Button className="bg-white text-primary hover:bg-white/90 w-full">
                <Calendar className="w-5 h-5 mr-2" />
                Book Appointment
              </Button>
            </div>

            <div className="space-y-4">
              {contactInfo.map((info, index) => (
                <Card key={index} className="hover:shadow-card-medical transition-all duration-300 bg-gradient-card border-border/50">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                        <info.icon className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-card-foreground mb-1">
                          {info.title}
                        </h4>
                        <p className="text-primary font-medium mb-1">
                          {info.value}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {info.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="shadow-medical bg-gradient-card border-border/50">
              <CardHeader>
                <CardTitle className="text-2xl text-card-foreground flex items-center">
                  <Send className="w-6 h-6 mr-3 text-primary" />
                  Send a Message
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-card-foreground">Full Name</label>
                    <Input placeholder="Enter your full name" className="border-border/50" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-card-foreground">Email Address</label>
                    <Input type="email" placeholder="your.email@example.com" className="border-border/50" />
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-card-foreground">Phone Number</label>
                    <Input placeholder="+234 (0) 123 456 7890" className="border-border/50" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-card-foreground">Consultation Type</label>
                    <select className="w-full h-10 px-3 py-2 bg-background border border-border/50 rounded-md text-card-foreground">
                      <option>General Consultation</option>
                      <option>Emergency Care</option>
                      <option>Preventive Medicine</option>
                      <option>Follow-up Appointment</option>
                      <option>Second Opinion</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-card-foreground">Message</label>
                  <Textarea 
                    placeholder="Describe your medical concern or inquiry. Please include any relevant symptoms, duration, and previous treatments if applicable."
                    className="min-h-32 border-border/50 resize-none"
                  />
                </div>

                <div className="bg-medical-teal-light/20 p-4 rounded-xl border border-medical-teal/20">
                  <p className="text-sm text-muted-foreground">
                    <strong>Medical Disclaimer:</strong> This contact form is for general inquiries and appointment requests only. 
                    For medical emergencies, please call emergency services immediately or visit the nearest emergency department.
                  </p>
                </div>

                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-medical">
                  <Send className="w-5 h-5 mr-2" />
                  Send Message
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Additional Information */}
        <div className="mt-16 grid md:grid-cols-3 gap-6">
          <Card className="text-center p-6 bg-gradient-card border-border/50 hover:shadow-card-medical transition-all duration-300">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-card-foreground mb-2">Patient Privacy</h3>
            <p className="text-muted-foreground text-sm">
              All patient information is kept strictly confidential in accordance with medical ethics and HIPAA guidelines.
            </p>
          </Card>

          <Card className="text-center p-6 bg-gradient-card border-border/50 hover:shadow-card-medical transition-all duration-300">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Clock className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-card-foreground mb-2">Quick Response</h3>
            <p className="text-muted-foreground text-sm">
              We typically respond to all inquiries within 24 hours during regular business hours.
            </p>
          </Card>

          <Card className="text-center p-6 bg-gradient-card border-border/50 hover:shadow-card-medical transition-all duration-300">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Calendar className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-card-foreground mb-2">Easy Scheduling</h3>
            <p className="text-muted-foreground text-sm">
              Flexible appointment scheduling to accommodate your busy lifestyle and health needs.
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;