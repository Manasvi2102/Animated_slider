import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, User } from 'lucide-react';
import chocolateImg from './assets/chocolate.png';
import strawberryImg from './assets/strawberry.png';
import matchaImg from './assets/matcha.png';
import './App.css';

const slides = [
  {
    id: 1,
    bgText: 'CHOCOLATE',
    title: 'Cocoa Crush',
    description: 'A splendid and creamy chocolate smoothie bowl packed with rich cocoa flavor, topped with crunchy nuts and fresh bananas.',
    bgColor: '#41271D',
    image: chocolateImg 
  },
  {
    id: 2,
    bgText: 'STRAWBERRY',
    title: 'Pink Bliss',
    description: 'A smooth and refreshing strawberry smoothie bowl packed with fresh ripe strawberries, perfectly blended with creamy yogurt.',
    bgColor: '#6A1519', 
    image: strawberryImg 
  },
  {
    id: 3,
    bgText: 'MATCHA',
    title: 'Matcha Zen',
    description: 'An energizing matcha blend with creamy coconut milk, garnished with chia seeds and fresh kiwi slices.',
    bgColor: '#2E4733', 
    image: matchaImg 
  }
];

// Animation variants for the huge background text
const bgTextVariants = {
  hidden: { opacity: 0, x: 200, scale: 0.9 },
  visible: { 
    opacity: 1, 
    x: 0, 
    scale: 1, 
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } 
  },
  exit: { 
    opacity: 0, 
    x: -200, 
    scale: 0.9, 
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } 
  }
};

function App() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex === slides.length - 1 ? 0 : prevIndex + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? slides.length - 1 : prevIndex - 1));
  };

  // Auto-slide effect
  React.useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex === slides.length - 1 ? 0 : prevIndex + 1));
    }, 3000); 


    return () => clearInterval(slideInterval);
  }, []);

  const currentSlide = slides[currentIndex];

  return (
    <motion.div 
      className="app-container"
      animate={{ backgroundColor: currentSlide.bgColor }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
    >

      <nav className="navbar">
        <div className="logo">Freshify</div>
        
        <div className="nav-center">
          <ul className="nav-links">
            <li className="active">Home</li>
            <li>About</li>
            <li>Shop</li>
            <li>Contact</li>
          </ul>
        </div>
        
        <div className="user-icon">
          <User size={20} />
        </div>
      </nav>


      <div className="slider-content">
        
        <div className="bg-text-container">
          <AnimatePresence mode="popLayout">
            <motion.h1
              key={currentSlide.id}
              variants={bgTextVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="bg-text"
            >
              {currentSlide.bgText}
            </motion.h1>
          </AnimatePresence>
        </div>

        
        <div className="image-container">
          <AnimatePresence mode="popLayout">
            <motion.img
              key={currentSlide.id}
              src={currentSlide.image}
              alt={currentSlide.title}
              className="bowl-image"
              initial={{ opacity: 0, x: 300, rotate: 45, scale: 0.8 }}
              animate={{ opacity: 1, x: 0, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, x: -300, rotate: -45, scale: 0.8 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }} 
            />
          </AnimatePresence>
        </div>

    
        <div className="text-info">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <h2>{currentSlide.title}</h2>
              <p>{currentSlide.description}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="controls">
          <button className="nav-btn" onClick={prevSlide}>
            <ChevronLeft size={24} />
          </button>
          <button className="nav-btn" onClick={nextSlide}>
            <ChevronRight size={24} />
          </button>
        </div>

      </div>
    </motion.div>
  );
}

export default App;
