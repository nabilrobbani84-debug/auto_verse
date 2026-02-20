import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Zap, Globe, Award } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: "Secure Transactions",
    description: "Bank-grade encryption and verified dealers ensure your purchase is safe.",
    color: "#00ff88"
  },
  {
    icon: Zap,
    title: "Instant Booking",
    description: "Book test drives and reserve vehicles instantly through our digital platform.",
    color: "#00bfff"
  },
  {
    icon: Globe,
    title: "Global Inventory",
    description: "Access a worldwide network of premium vehicles and exclusive imports.",
    color: "#ff0088"
  },
  {
    icon: Award,
    title: "Certified Quality",
    description: "Every vehicle passes a rigorous 150-point inspection before listing.",
    color: "#ffff00"
  }
];

const Features = () => {
  return (
    <section id="services" className="py-24 bg-dark-bg relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-neon-green/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-neon-blue/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Why <span className="text-gradient">AutoVerse?</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto">We combine cutting-edge technology with premium service to deliver the ultimate car buying experience.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/20 transition-all group hover:transform hover:-translate-y-2"
            >
              <div 
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg"
                style={{ background: `rgba(255,255,255,0.05)`, border: `1px solid ${feature.color}30` }}
              >
                <feature.icon size={28} style={{ color: feature.color }} />
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
