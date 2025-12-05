import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { 
  ArrowRight, 
  Check, 
  ChevronRight, 
  Menu, 
  Search, 
  Star, 
  Briefcase, 
  Building2, 
  FileText, 
  Calculator, 
  Users, 
  LineChart, 
  ShieldCheck,
  Award,
  Scale,
  BookOpen,
  MapPin,
  Quote
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";

// Import images
import heroImage from "@assets/generated_images/professional_male_cpa_portrait_dark_background.png";
import aboutImage from "@assets/generated_images/man_sitting_in_cozy_office.png";
import chooseImage from "@assets/generated_images/professional_man_standing_in_office.png";
import ctaImage from "@assets/generated_images/friendly_man_smiling_portrait.png";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-[#0A2A28]/95 backdrop-blur-md border-b border-white/10 text-white py-4">
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="font-bold text-2xl tracking-tighter font-sans italic">David Giant</div>
            <span className="text-[10px] align-top relative -top-2">®</span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
            <a href="#" className="text-white hover:text-primary transition-colors">Início</a>
            <a href="#about" className="hover:text-primary transition-colors">Sobre</a>
            <a href="#services" className="hover:text-primary transition-colors">Serviços</a>
            <a href="#materials" className="hover:text-primary transition-colors">Materiais Gratuitos</a>
            <a href="#contact" className="hover:text-primary transition-colors">Agendar Reunião</a>
          </div>

          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 rounded-full">
              <Search className="w-5 h-5" />
            </Button>
            <Button className="hidden md:flex bg-primary hover:bg-primary/90 text-white rounded-full px-6">
              Contato
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              className="md:hidden text-white"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <Menu className="w-6 h-6" />
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-[#0A2A28] text-white pt-12 pb-20 md:pt-20 md:pb-32 overflow-hidden relative">
        {/* Background decorative elements could go here */}
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent opacity-50 pointer-events-none"></div>

        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial="initial"
              animate="animate"
              variants={staggerContainer}
              className="space-y-8 relative z-10"
            >
              <motion.h1 variants={fadeIn} className="text-4xl md:text-6xl font-bold leading-[1.1] tracking-tight text-balance">
                Consultoria financeira personalizada para quem exige <span className="text-primary">mais do que o básico</span>
              </motion.h1>
              
              <motion.p variants={fadeIn} className="text-gray-300 text-lg md:text-xl max-w-lg leading-relaxed">
                Atendo pessoas e famílias que buscam proteção patrimonial, decisões estratégicas e tranquilidade financeira — com discrição, clareza e visão de longo prazo.
              </motion.p>
              
              <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 h-14 text-lg font-medium shadow-[0_0_20px_rgba(52,211,153,0.3)]">
                  Agende uma reunião confidencial <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </motion.div>

              <motion.div variants={fadeIn} className="pt-8 flex items-center gap-4">
                <div className="flex flex-col">
                   <div className="flex items-center gap-1 text-primary">
                     <Star className="w-5 h-5 fill-current" />
                     <Star className="w-5 h-5 fill-current" />
                     <Star className="w-5 h-5 fill-current" />
                     <Star className="w-5 h-5 fill-current" />
                     <Star className="w-5 h-5 fill-current" />
                   </div>
                   <p className="text-sm text-gray-400 mt-1">
                     <span className="text-white font-bold">4.9/5</span> of clients report financial clarity weeks after using Giant.
                   </p>
                </div>
              </motion.div>
              
              <div className="pt-12">
                 <h3 className="text-xl font-bold italic mb-1">David Giant ®</h3>
                 <p className="text-xs text-gray-500 max-w-md">
                   Consulting Services, Corporate Taxes, Financial Planning, Incorporation and Dissolution, Partnership, LLC/LLP & S Corporation Taxes
                 </p>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative z-10 rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                <img 
                  src={heroImage} 
                  alt="David Giant CPA" 
                  className="w-full aspect-[4/5] object-cover object-top"
                />
                
                <div className="absolute bottom-6 left-0 right-0 flex justify-center">
                  <div className="bg-[#0A2A28]/80 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full flex items-center gap-2 text-sm font-medium">
                     <ShieldCheck className="w-4 h-4 text-primary" /> Licensed in California
                  </div>
                </div>
              </div>
              
              {/* Decorative blur behind image */}
              <div className="absolute -inset-4 bg-primary/20 blur-3xl rounded-full -z-10"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Me Section */}
      <section id="about" className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
             <div className="order-2 md:order-1 relative">
               <div className="rounded-3xl overflow-hidden shadow-xl">
                 <img 
                    src={aboutImage} 
                    alt="David in his office" 
                    className="w-full h-full object-cover"
                 />
               </div>
             </div>
             
             <div className="order-1 md:order-2 space-y-6">
               <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-gray-500">
                 <span className="w-2 h-2 rounded-full bg-primary"></span> About Me
               </div>
               
               <h2 className="text-4xl font-bold text-slate-900">David Giant ®</h2>
               
               <p className="text-gray-600 leading-relaxed">
                 David is a licensed CPA based in California, backed by years of experience in tax advisory, financial planning, and business structuring. With a deep understanding of California state laws and federal tax regulations, David is committed to offering transparent, compliant, and strategic financial guidance for both individuals and corporations.
               </p>
               
               <Button className="bg-primary hover:bg-primary/90 text-white rounded-full px-8">
                 More About Me <ArrowRight className="ml-2 w-4 h-4" />
               </Button>
               
               <div className="grid grid-cols-2 gap-6 pt-8 border-t border-gray-100 mt-8">
                 <div className="bg-gray-50 p-4 rounded-xl">
                   <div className="text-primary mb-2">
                     <Award className="w-5 h-5" />
                   </div>
                   <div className="text-sm font-semibold text-gray-900">License Number</div>
                   <div className="text-xs text-gray-500">California CPA #842937</div>
                 </div>
                 <div className="bg-gray-50 p-4 rounded-xl">
                   <div className="text-primary mb-2">
                     <MapPin className="w-5 h-5" />
                   </div>
                   <div className="text-sm font-semibold text-gray-900">Location</div>
                   <div className="text-xs text-gray-500">Newport Beach, CA</div>
                 </div>
               </div>
             </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gray-50/50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-2xl mb-12">
             <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-gray-500 mb-4">
               <span className="w-2 h-2 rounded-full bg-primary"></span> Service
             </div>
             <h2 className="text-3xl md:text-4xl font-bold mb-4">
               Services <span className="text-primary">Offered</span>
             </h2>
             <p className="text-gray-600">
               Comprehensive financial services tailored to meet your unique needs and goals.
             </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Service 1 */}
            <Card className="border-none shadow-sm hover:shadow-md transition-shadow bg-white group">
              <CardContent className="p-8 space-y-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <Briefcase className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold">Consulting Services</h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  Tailored financial advice for businesses and individuals to optimize your financial strategy.
                </p>
              </CardContent>
            </Card>

            {/* Service 2 - Highlighted */}
            <Card className="border-none shadow-md bg-primary text-white relative overflow-hidden">
              <CardContent className="p-8 space-y-4 relative z-10">
                <div className="flex justify-between items-start">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white">
                    <Calculator className="w-5 h-5" />
                  </div>
                  <Button variant="secondary" size="sm" className="bg-white text-primary hover:bg-white/90 rounded-full text-xs h-8">
                    Learn More <ArrowRight className="ml-1 w-3 h-3" />
                  </Button>
                </div>
                <h3 className="text-xl font-bold pt-2">Corporate Taxes</h3>
                <p className="text-sm text-white/80 leading-relaxed">
                  Strategic tax planning and execution for corporations.
                </p>
              </CardContent>
            </Card>

            {/* Service 3 */}
            <Card className="border-none shadow-sm hover:shadow-md transition-shadow bg-white group">
              <CardContent className="p-8 space-y-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <LineChart className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold">Financial Planning</h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  Long-term wealth management and budgeting solutions for sustainable financial growth.
                </p>
              </CardContent>
            </Card>

            {/* Service 4 */}
            <Card className="border-none shadow-sm hover:shadow-md transition-shadow bg-white group">
              <CardContent className="p-8 space-y-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <FileText className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold">Incorporation & Dissolution</h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  Advice and support for setting up or closing down businesses with proper legal compliance.
                </p>
              </CardContent>
            </Card>

            {/* Service 5 */}
            <Card className="border-none shadow-sm hover:shadow-md transition-shadow bg-white group">
              <CardContent className="p-8 space-y-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <Users className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold">Partnership, LLC/LLP Structuring</h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  Expert guidance on structuring and filing for partnerships and limited liability entities.
                </p>
              </CardContent>
            </Card>

            {/* Service 6 */}
            <Card className="border-none shadow-sm hover:shadow-md transition-shadow bg-white group">
              <CardContent className="p-8 space-y-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <Building2 className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold">S Corporation Taxes</h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  Specialized expertise in S Corp compliance, elections, and tax preparation services.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[3/4]">
              <img 
                src={chooseImage} 
                alt="Why Choose David" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-8 left-8 text-white">
                <Quote className="w-12 h-12 text-primary mb-4 opacity-80" />
                <p className="text-lg font-medium italic max-w-xs">
                  "Integrity and precision are the cornerstones of my practice."
                </p>
              </div>
            </div>

            <div className="space-y-10">
               <div className="space-y-4">
                  <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-gray-500">
                    <span className="w-2 h-2 rounded-full bg-primary"></span> Why Choose Me?
                  </div>
                  <h2 className="text-4xl font-bold">Why Choose <span className="text-primary">David?</span></h2>
                  <p className="text-gray-600">Experience the difference of working with a dedicated professional.</p>
               </div>

               <div className="grid sm:grid-cols-2 gap-6">
                 <div className="bg-gray-50 p-6 rounded-2xl hover:bg-white hover:shadow-lg transition-all duration-300 border border-transparent hover:border-gray-100">
                   <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-primary mb-4">
                     <Award className="w-5 h-5" />
                   </div>
                   <h4 className="font-bold text-lg mb-2">Certified & Verified CPA</h4>
                   <p className="text-xs text-gray-500">Licensed California CPA with proven expertise and credentials.</p>
                 </div>

                 <div className="bg-gray-50 p-6 rounded-2xl hover:bg-white hover:shadow-lg transition-all duration-300 border border-transparent hover:border-gray-100">
                   <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-primary mb-4">
                     <Scale className="w-5 h-5" />
                   </div>
                   <h4 className="font-bold text-lg mb-2">Ethics-Driven Practice</h4>
                   <p className="text-xs text-gray-500">Committed to the highest standards of professional ethics and integrity.</p>
                 </div>

                 <div className="bg-gray-50 p-6 rounded-2xl hover:bg-white hover:shadow-lg transition-all duration-300 border border-transparent hover:border-gray-100">
                   <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-primary mb-4">
                     <Users className="w-5 h-5" />
                   </div>
                   <h4 className="font-bold text-lg mb-2">Personalized Financial Advice</h4>
                   <p className="text-xs text-gray-500">Customized solutions tailored to your unique financial situation.</p>
                 </div>

                 <div className="bg-gray-50 p-6 rounded-2xl hover:bg-white hover:shadow-lg transition-all duration-300 border border-transparent hover:border-gray-100">
                   <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-primary mb-4">
                     <BookOpen className="w-5 h-5" />
                   </div>
                   <h4 className="font-bold text-lg mb-2">California Tax Law Expertise</h4>
                   <p className="text-xs text-gray-500">Deep understanding of state codes and federal tax regulations.</p>
                 </div>
               </div>

               <Button className="bg-primary hover:bg-primary/90 text-white rounded-full px-8">
                 Get in Touch <ArrowRight className="ml-2 w-4 h-4" />
               </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Industries Served Banner */}
      <section className="py-10 bg-[#EAFBF4] border-y border-primary/10 overflow-hidden">
         <div className="container mx-auto px-4">
           <div className="flex flex-col md:flex-row items-center justify-center gap-8 text-center md:text-left">
             <span className="font-bold text-gray-700 whitespace-nowrap">Industries Served</span>
             <div className="flex flex-wrap justify-center gap-4">
               {["Ecommerce Businesses", "Real Estate", "Small Businesses", "Startups", "Individual Professionals"].map((industry) => (
                 <Badge key={industry} variant="secondary" className="bg-white hover:bg-white text-teal-800 px-4 py-2 rounded-full shadow-sm text-sm font-medium border border-teal-100 flex items-center gap-2">
                   <div className="w-2 h-2 rounded-full bg-primary"></div>
                   {industry}
                 </Badge>
               ))}
             </div>
           </div>
         </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-wider text-gray-500 mb-4">
               <span className="w-2 h-2 rounded-full bg-primary"></span> Testimonials
             </div>
             <h2 className="text-3xl md:text-4xl font-bold">
               Client <span className="text-primary">Testimonials</span>
             </h2>
             <p className="text-gray-600 mt-4">Hear what our satisfied clients have to say about our services.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Testimonial 1 */}
            <div className="bg-gray-50 p-8 rounded-3xl relative">
              <div className="absolute top-8 left-8 text-primary/20">
                <Quote className="w-10 h-10" />
              </div>
              <div className="relative z-10 pt-8">
                <p className="text-lg font-medium text-gray-800 mb-8">
                  "Chatassist transformed the way we interact with our customers, offering instant support 24/7."
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gray-200 overflow-hidden">
                     <img src="https://i.pravatar.cc/150?u=a042581f4e29026024d" alt="User" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Robert Fox</h4>
                    <p className="text-xs text-gray-500">Co-founder & CEO at Kinbase</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              {/* Testimonial 2 */}
              <div className="bg-gray-50 p-8 rounded-3xl">
                <p className="font-medium text-gray-800 mb-6">
                  "The integration with our website and CRM was smooth, and AI picked workflows right away."
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden">
                     <img src="https://i.pravatar.cc/150?u=a042581f4e29026704d" alt="User" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-gray-900">Guy Hawkins</h4>
                    <p className="text-[10px] text-gray-500">Co-Founder & CEO at Arowwai</p>
                  </div>
                </div>
              </div>

              {/* Testimonial 3 */}
              <div className="bg-gray-50 p-8 rounded-3xl">
                <p className="font-medium text-gray-800 mb-6">
                  "Chatassist doesn't just answer questions; it truly understands our users."
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden">
                     <img src="https://i.pravatar.cc/150?u=a04258114e29026302d" alt="User" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-gray-900">Cody Fisher</h4>
                    <p className="text-[10px] text-gray-500">Co-Founder & CEO at Arowwai</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-[#F8FAFC]">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-12 gap-12">
            <div className="md:col-span-4">
               <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-gray-500 mb-4">
                 <span className="w-2 h-2 rounded-full bg-primary"></span> Frequently Asked Questions
               </div>
               <h2 className="text-3xl font-bold text-slate-900 mb-4">
                 Frequently Asked <span className="text-primary">Questions</span>
               </h2>
               <p className="text-gray-600 mb-8">
                 Get answers to common questions about our CPA services.
               </p>
            </div>

            <div className="md:col-span-8">
              <Accordion type="single" collapsible className="w-full space-y-4">
                <AccordionItem value="item-1" className="bg-white px-6 rounded-xl border-none shadow-sm">
                  <AccordionTrigger className="hover:no-underline font-bold text-gray-800 py-6">What services does David offer?</AccordionTrigger>
                  <AccordionContent className="text-gray-500 pb-6">
                    David offers comprehensive financial services including consulting, tax preparation, financial planning, business incorporation, and specialized tax services for corporations and partnerships.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2" className="bg-white px-6 rounded-xl border-none shadow-sm">
                  <AccordionTrigger className="hover:no-underline font-bold text-gray-800 py-6">How long does a typical project take?</AccordionTrigger>
                  <AccordionContent className="text-gray-500 pb-6">
                    Timelines vary based on the complexity of the service. Tax preparation can take 1-2 weeks, while ongoing consulting is a continuous partnership.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3" className="bg-white px-6 rounded-xl border-none shadow-sm">
                  <AccordionTrigger className="hover:no-underline font-bold text-gray-800 py-6">Do you work with startups and small businesses?</AccordionTrigger>
                  <AccordionContent className="text-gray-500 pb-6">
                    Yes, I specialize in helping startups and small businesses set up their financial structures correctly from day one.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-4" className="bg-white px-6 rounded-xl border-none shadow-sm">
                  <AccordionTrigger className="hover:no-underline font-bold text-gray-800 py-6">What makes your firm different?</AccordionTrigger>
                  <AccordionContent className="text-gray-500 pb-6">
                    My approach combines deep regulatory knowledge with a personalized, ethics-driven commitment to your specific financial goals.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-5" className="bg-white px-6 rounded-xl border-none shadow-sm">
                  <AccordionTrigger className="hover:no-underline font-bold text-gray-800 py-6">Do you provide ongoing support and maintenance?</AccordionTrigger>
                  <AccordionContent className="text-gray-500 pb-6">
                    Absolutely. I believe in long-term relationships and provide year-round support, not just during tax season.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-12">
        <div className="container mx-auto px-4 md:px-6">
          <div className="bg-[#335C57] rounded-3xl overflow-hidden relative">
             <div className="absolute inset-0 bg-gradient-to-r from-[#0A2A28] to-[#335C57]/80 z-0"></div>
             
             <div className="grid md:grid-cols-2 gap-8 relative z-10 items-center">
               <div className="p-10 md:p-16 space-y-6">
                 <h2 className="text-3xl md:text-4xl font-bold text-white">
                   Ready to Write Your Own Success Story?
                 </h2>
                 <p className="text-gray-300 max-w-md">
                   Join hundreds of satisfied clients who transformed their careers through expert reporting. Whether you're just starting or looking to scale, I'm here to help.
                 </p>
                 <Button className="bg-white text-[#0A2A28] hover:bg-gray-100 rounded-full px-8 mt-4">
                   Connect Me Now <ArrowRight className="ml-2 w-4 h-4" />
                 </Button>
               </div>
               
               <div className="hidden md:block relative h-full min-h-[300px]">
                  <img 
                    src={ctaImage} 
                    alt="Success" 
                    className="absolute bottom-0 right-10 w-64 h-auto object-contain drop-shadow-2xl"
                  />
               </div>
             </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white pt-20 pb-10 border-t border-gray-100">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10 mb-16">
             <div className="col-span-2 lg:col-span-2 space-y-6">
                <div className="font-bold text-2xl tracking-tighter font-sans italic text-slate-900">David Giant ®</div>
                <p className="text-gray-500 text-sm max-w-xs leading-relaxed">
                  Helping individuals and businesses make informed financial decisions through expert tax and consulting services.
                </p>
                <div className="flex gap-4 pt-2">
                  <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-primary hover:text-white transition-colors cursor-pointer">
                    <span className="sr-only">Facebook</span>
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"></path></svg>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-primary hover:text-white transition-colors cursor-pointer">
                    <span className="sr-only">Twitter</span>
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"></path></svg>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-primary hover:text-white transition-colors cursor-pointer">
                    <span className="sr-only">Instagram</span>
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"></path><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line></svg>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-primary hover:text-white transition-colors cursor-pointer">
                    <span className="sr-only">LinkedIn</span>
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z"></path><rect width="4" height="12" x="2" y="9"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                  </div>
                </div>
             </div>

             <div>
               <h4 className="font-bold mb-6 text-sm uppercase tracking-wider">Home</h4>
               <ul className="space-y-4 text-sm text-gray-500">
                 <li><a href="#" className="hover:text-primary">About Us</a></li>
                 <li><a href="#" className="hover:text-primary">Features</a></li>
                 <li><a href="#" className="hover:text-primary">Career</a></li>
                 <li><a href="#" className="hover:text-primary">Pricing</a></li>
               </ul>
             </div>

             <div>
               <h4 className="font-bold mb-6 text-sm uppercase tracking-wider">Resources</h4>
               <ul className="space-y-4 text-sm text-gray-500">
                 <li><a href="#" className="hover:text-primary">Blog & Article</a></li>
                 <li><a href="#" className="hover:text-primary">Case Studies</a></li>
                 <li><a href="#" className="hover:text-primary">Contact Me</a></li>
                 <li><a href="#" className="hover:text-primary">Integrations</a></li>
               </ul>
             </div>

             <div>
               <h4 className="font-bold mb-6 text-sm uppercase tracking-wider">Company</h4>
               <ul className="space-y-4 text-sm text-gray-500">
                 <li><a href="#" className="hover:text-primary">Privacy policy</a></li>
                 <li><a href="#" className="hover:text-primary">Terms conditions</a></li>
                 <li><a href="#" className="hover:text-primary">Changelog</a></li>
               </ul>
             </div>
          </div>

          <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-400">
            <p>© 2024 David Giant Inc. All rights reserved.</p>
            <p>Designed by Replit Agent</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
