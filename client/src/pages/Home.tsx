import { useState } from "react";
import { motion } from "framer-motion";
import { SERVICES } from "@shared/schema";
import { ServiceCard } from "@/components/ServiceCard";
import { BookingModal } from "@/components/BookingModal";
import { NeonButton } from "@/components/NeonButton";
import { ChevronDown } from "lucide-react";

export default function Home() {
  const [selectedService, setSelectedService] = useState<string | null>(null);

  const scrollToServices = () => {
    const element = document.getElementById("services");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden font-sans">
      {/* Background Effects */}
      <div className="fixed inset-0 bg-grid-pattern opacity-[0.15] pointer-events-none" />
      <div className="fixed top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[128px] pointer-events-none" />
      <div className="fixed bottom-0 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[128px] pointer-events-none" />

      {/* Hero Section */}
      <header className="relative pt-32 pb-20 px-6 sm:px-12 lg:px-24 container mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 backdrop-blur-sm text-primary text-sm font-semibold tracking-wider uppercase">
            Future-Ready Infrastructure
          </div>
          <h1 className="text-5xl sm:text-7xl font-bold tracking-tight mb-8">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/50">Next Gen</span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-primary text-glow">Tech Solutions</span>
          </h1>
          <p className="max-w-2xl mx-auto text-muted-foreground text-lg sm:text-xl mb-12 leading-relaxed">
            Professional installation and network architecture services. Secure your premises and optimize your connectivity with our enterprise-grade solutions.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <NeonButton size="lg" onClick={scrollToServices}>
              Explore Services
            </NeonButton>
            <NeonButton variant="outline" size="lg" onClick={() => window.open('tel:+1234567890')}>
              Contact Support
            </NeonButton>
          </div>
        </motion.div>
      </header>

      {/* Scroll Indicator */}
      <motion.div 
        className="flex justify-center mb-20"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <ChevronDown className="text-primary/50" size={32} />
      </motion.div>

      {/* Services Grid */}
      <section id="services" className="py-24 px-6 sm:px-12 lg:px-24 container mx-auto relative z-10">
        <div className="mb-16 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Our Expertise</h2>
          <div className="h-1 w-24 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {SERVICES.map((service, index) => (
            <ServiceCard 
              key={service.id} 
              {...service} 
              index={index}
              onSelect={setSelectedService}
            />
          ))}
        </div>
      </section>

      {/* Stats / Trust Section */}
      <section className="py-20 border-t border-white/5 bg-black/20 backdrop-blur-sm">
        <div className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { label: "Installations", value: "500+" },
            { label: "Happy Clients", value: "98%" },
            { label: "Support", value: "24/7" },
            { label: "Warranty", value: "1 Year" },
          ].map((stat, i) => (
            <div key={i} className="flex flex-col items-center">
              <span className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-white to-white/20 mb-2 font-display">
                {stat.value}
              </span>
              <span className="text-primary/80 font-medium uppercase tracking-widest text-sm">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5 bg-background">
        <div className="container mx-auto px-6 text-center text-muted-foreground text-sm">
          <p>© {new Date().getFullYear()} Tech Solutions. Built for the future.</p>
        </div>
      </footer>

      <BookingModal 
        isOpen={!!selectedService} 
        onClose={() => setSelectedService(null)} 
        serviceId={selectedService}
      />
    </div>
  );
}
