import { motion } from "framer-motion";
import { ArrowRight, Server, Shield, Globe, Cpu } from "lucide-react";
import { NeonButton } from "./NeonButton";

interface ServiceCardProps {
  id: string;
  title: string;
  description: string;
  price: string;
  onSelect: (id: string) => void;
  index: number;
}

const icons: Record<string, any> = {
  cctv: Shield,
  os: Cpu,
  lan: Server,
  network: Globe
};

export function ServiceCard({ id, title, description, price, onSelect, index }: ServiceCardProps) {
  const Icon = icons[id] || Server;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="group relative h-full"
    >
      <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-accent rounded-xl opacity-20 group-hover:opacity-100 blur transition duration-500" />
      <div className="relative h-full bg-background/90 backdrop-blur-xl border border-white/10 p-6 rounded-xl flex flex-col items-start gap-4">
        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-300">
          <Icon size={24} />
        </div>
        
        <div className="flex-1">
          <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{title}</h3>
          <p className="text-muted-foreground text-sm leading-relaxed mb-4">{description}</p>
        </div>

        <div className="w-full flex items-center justify-between border-t border-white/5 pt-4 mt-auto">
          <span className="text-lg font-bold text-accent">{price}</span>
          <NeonButton 
            variant="outline" 
            size="sm" 
            onClick={() => onSelect(id)}
            className="group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all"
          >
            Book Now <ArrowRight size={16} className="ml-2" />
          </NeonButton>
        </div>
      </div>
    </motion.div>
  );
}
