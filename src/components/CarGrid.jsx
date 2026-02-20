import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cars } from '../data/cars';
import { ArrowRight, Gauge, Zap, X, Fuel, Calendar } from 'lucide-react';
import { useState } from 'react';

const CarCard = ({ car, index, onSelect }) => {
  return (
    <motion.div
      layoutId={`card-${car.id}`}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative bg-surface-dark rounded-2xl overflow-hidden border border-white/10 hover:border-neon-green/50 transition-all duration-300 hover:shadow-2xl hover:shadow-neon-green/10 flex flex-col"
    >
      <div className="h-48 md:h-64 overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-t from-surface-dark to-transparent z-10 opacity-60" />
        <motion.img 
          layoutId={`image-${car.id}`}
          src={car.image} 
          alt={car.name} 
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-4 right-4 z-20 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
          <span className="text-xs font-bold text-neon-green">{car.category}</span>
        </div>
      </div>

      <div className="p-6 relative z-20 flex flex-col flex-grow">
        <motion.h3 layoutId={`title-${car.name}`} className="text-2xl font-bold mb-1 group-hover:text-neon-green transition-colors">{car.name}</motion.h3>
        <p className="text-neon-green font-mono text-lg mb-4">{car.price}</p>
        
        <div className="flex gap-4 mb-6 text-sm text-gray-400">
          <div className="flex items-center gap-1">
            <Gauge size={14} className="text-neon-blue" />
            <span>{car.specs.speed}</span>
          </div>
          <div className="flex items-center gap-1">
            <Zap size={14} className="text-neon-blue" />
            <span>{car.specs.acceleration} 0-100</span>
          </div>
        </div>

        <button 
          onClick={() => onSelect(car)}
          className="mt-auto w-full py-3 rounded-xl bg-white/5 hover:bg-neon-green hover:text-black border border-white/10 hover:border-transparent transition-all flex items-center justify-center gap-2 group-hover:shadow-[0_0_20px_rgba(0,255,136,0.2)] font-semibold cursor-pointer"
        >
          <span>View Details</span>
          <ArrowRight size={16} />
        </button>
      </div>
    </motion.div>
  );
};

const CarGrid = () => {
  const [selectedCar, setSelectedCar] = useState(null);
  const [showAll, setShowAll] = useState(false);
  const [bookingType, setBookingType] = useState(null); // 'order' or 'testDrive'
  const [isSuccess, setIsSuccess] = useState(false);

  const handleClose = () => {
    setSelectedCar(null);
    setBookingType(null);
    setIsSuccess(false);
  };

  const handleBooking = (type) => {
    setBookingType(type);
    setIsSuccess(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setIsSuccess(true);
    }, 1000);
  };

  const displayedCars = showAll ? cars : cars.slice(0, 4);

  return (
    <section id="showroom" className="py-20 px-6 bg-dark-bg">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-between items-end mb-12"
        >
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">LATEST <span className="text-gradient">ARRIVALS</span></h2>
            <p className="text-gray-400 max-w-xl">Discover our curated selection of high-performance vehicles, engineered for those who demand excellence.</p>
          </div>
          <button 
            onClick={() => setShowAll(!showAll)}
            className="hidden md:flex items-center gap-2 text-neon-green hover:text-neon-blue transition-colors font-medium"
          >
            {showAll ? 'Show Less' : 'View All Inventory'} <ArrowRight size={18} className={`transform transition-transform ${showAll ? 'rotate-180' : ''}`} />
          </button>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {displayedCars.map((car, index) => (
            <CarCard key={car.id} car={car} index={index} onSelect={setSelectedCar} />
          ))}
        </div>
        
        {/* Mobile View All Button */}
        <div className="mt-12 flex justify-center md:hidden">
          <button 
            onClick={() => setShowAll(!showAll)}
            className="btn-primary w-full max-w-xs flex items-center justify-center gap-2"
          >
            {showAll ? 'Show Less' : 'View All Inventory'} <ArrowRight size={18} className={`transform transition-transform ${showAll ? 'rotate-180' : ''}`} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {selectedCar && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={handleClose}
          >
            <motion.div 
              layoutId={`card-${selectedCar.id}`}
              className="bg-surface-dark border border-white/10 rounded-3xl overflow-hidden max-w-4xl w-full max-h-[90vh] overflow-y-auto relative shadow-2xl shadow-neon-green/20"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={handleClose}
                className="absolute top-4 right-4 z-50 bg-black/50 p-2 rounded-full text-white hover:text-neon-green hover:bg-black transition-colors"
              >
                <X size={24} />
              </button>
              
              <div className="grid md:grid-cols-2">
                <div className="h-64 md:h-auto relative">
                  <motion.img 
                    layoutId={`image-${selectedCar.id}`}
                    src={selectedCar.image} 
                    alt={selectedCar.name} 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-dark to-transparent opacity-50 md:opacity-0" />
                </div>
                
                <div className="p-8">
                  {!bookingType ? (
                    /* Car Details View */
                    <>
                      <div className="mb-6">
                        <span className="text-neon-green text-sm font-bold tracking-wider mb-2 block">{selectedCar.category}</span>
                        <motion.h3 layoutId={`title-${selectedCar.name}`} className="text-3xl md:text-4xl font-bold mb-2">{selectedCar.name}</motion.h3>
                        <p className="text-2xl text-white/90 font-mono">{selectedCar.price}</p>
                      </div>

                      <div className="grid grid-cols-2 gap-4 mb-8">
                        <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                          <Gauge className="text-neon-blue mb-2" size={24} />
                          <p className="text-gray-400 text-xs">Top Speed</p>
                          <p className="font-bold text-lg">{selectedCar.specs.speed}</p>
                        </div>
                        <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                          <Zap className="text-neon-blue mb-2" size={24} />
                          <p className="text-gray-400 text-xs">0-100 km/h</p>
                          <p className="font-bold text-lg">{selectedCar.specs.acceleration}</p>
                        </div>
                        <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                          <Fuel className="text-neon-green mb-2" size={24} />
                          <p className="text-gray-400 text-xs">Range/Econ</p>
                          <p className="font-bold text-lg">500 km</p>
                        </div>
                        <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                          <Calendar className="text-neon-green mb-2" size={24} />
                          <p className="text-gray-400 text-xs">Year</p>
                          <p className="font-bold text-lg">2026</p>
                        </div>
                      </div>

                      <p className="text-gray-400 mb-8 leading-relaxed">
                        Experience the pinnacle of automotive engineering. The {selectedCar.name} combines raw power with sophisticated luxury, designed for those who refuse to compromise.
                      </p>

                      <div className="flex gap-4">
                        <button 
                          onClick={() => handleBooking('order')}
                          className="flex-1 py-4 bg-neon-green text-black font-bold rounded-xl hover:bg-neon-blue transition-colors hover:shadow-lg hover:shadow-neon-green/25"
                        >
                          Order Now
                        </button>
                        <button 
                          onClick={() => handleBooking('testDrive')}
                          className="flex-1 py-4 bg-white/5 text-white font-bold rounded-xl hover:bg-white/10 border border-white/10 transition-colors"
                        >
                          Book Test Drive
                        </button>
                      </div>
                    </>
                  ) : (
                    /* Booking Form View */
                    <div className="h-full flex flex-col">
                      <h3 className="text-2xl font-bold mb-2">
                        {isSuccess ? 'Success!' : (bookingType === 'order' ? 'Reserve Your Vehicle' : 'Schedule Test Drive')}
                      </h3>
                      <p className="text-gray-400 mb-6 text-sm">
                        {isSuccess 
                          ? `Thank you for your interest in the ${selectedCar.name}. We will be in touch shortly.` 
                          : `Please fill out the form below to ${bookingType === 'order' ? 'start your reservation' : 'book a test drive'}.`
                        }
                      </p>

                      {isSuccess ? (
                         <div className="flex-grow flex flex-col items-center justify-center text-center p-8 bg-green-500/10 rounded-2xl border border-green-500/20">
                           <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mb-4 shadow-lg shadow-green-500/30">
                             <ArrowRight size={32} className="text-black transform -rotate-45" /> {/* Using ArrowRight as a checkmark because I don't want to import Check right now to avoid errors, or I can use existing icons */}
                           </div>
                           <h4 className="text-xl font-bold text-green-400 mb-2">Request Received</h4>
                           <p className="text-gray-300">Our team will contact you within 24 hours.</p>
                           <button onClick={handleClose} className="mt-8 px-8 py-3 bg-white/10 hover:bg-white/20 rounded-xl transition-colors">
                             Close
                           </button>
                         </div>
                      ) : (
                        <form onSubmit={handleSubmit} className="flex-grow flex flex-col gap-4">
                          <div className="grid grid-cols-2 gap-4">
                            <input type="text" placeholder="First Name" required className="bg-white/5 border border-white/10 rounded-xl p-3 focus:outline-none focus:border-neon-green transition-colors" />
                            <input type="text" placeholder="Last Name" required className="bg-white/5 border border-white/10 rounded-xl p-3 focus:outline-none focus:border-neon-green transition-colors" />
                          </div>
                          <input type="email" placeholder="Email Address" required className="bg-white/5 border border-white/10 rounded-xl p-3 focus:outline-none focus:border-neon-green transition-colors" />
                          <input type="tel" placeholder="Phone Number" required className="bg-white/5 border border-white/10 rounded-xl p-3 focus:outline-none focus:border-neon-green transition-colors" />
                          
                          {bookingType === 'testDrive' && (
                             <input type="date" required className="bg-white/5 border border-white/10 rounded-xl p-3 focus:outline-none focus:border-neon-green transition-colors text-gray-400" />
                          )}
                          
                          <textarea placeholder="Additional Comments or Requests..." rows={3} className="bg-white/5 border border-white/10 rounded-xl p-3 focus:outline-none focus:border-neon-green transition-colors resize-none"></textarea>

                          <div className="mt-auto flex gap-4 pt-4">
                            <button 
                              type="button" 
                              onClick={() => setBookingType(null)} 
                              className="px-6 py-3 rounded-xl border border-white/20 hover:bg-white/10 transition-colors"
                            >
                              Back
                            </button>
                            <button 
                              type="submit" 
                              className="flex-grow py-3 bg-neon-green text-black font-bold rounded-xl hover:bg-neon-blue transition-colors hover:shadow-lg hover:shadow-neon-green/25"
                            >
                              {bookingType === 'order' ? 'Submit Reservation' : 'Confirm Booking'}
                            </button>
                          </div>
                        </form>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default CarGrid;
