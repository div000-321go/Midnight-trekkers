import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiMapPin, FiClock, FiStar, FiArrowRight } from 'react-icons/fi';
import { useState } from 'react';

const difficultyColors = {
  Easy: 'bg-green-100 text-green-700 border-green-200',
  Moderate: 'bg-yellow-100 text-yellow-700 border-yellow-200',
  Challenging: 'bg-orange-100 text-orange-700 border-orange-200',
  Extreme: 'bg-red-100 text-red-700 border-red-200',
};

// Helper function to strip HTML tags
const stripHtml = (html) => {
  if (!html) return '';
  const tmp = document.createElement("DIV");
  tmp.innerHTML = html;
  let text = tmp.textContent || tmp.innerText || "";

  if (text.includes('<') && text.includes('>')) {
    tmp.innerHTML = text;
    text = tmp.textContent || tmp.innerText || "";
  }
  return text;
};

const TrekCard = ({ trek, index = 0 }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const mainImage = trek.images?.[0]?.url || 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800';

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group bg-white rounded-lg overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 border border-gray-100"
    >
      <Link to={`/treks/${trek._id}`} className="block h-full flex flex-col">
        {/* Image Container */}
        <div className="relative h-56 overflow-hidden">
          {!imageLoaded && (
            <div className="absolute inset-0 bg-gray-200 animate-pulse" />
          )}
          <img
            src={mainImage}
            alt={trek.title}
            className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
            onLoad={() => setImageLoaded(true)}
            loading="lazy"
          />

          {/* Featured Badge */}
          {trek.featured && (
            <div className="absolute top-4 left-4 px-3 py-1 bg-primary text-white text-xs font-bold uppercase tracking-wider rounded-sm shadow-md">
              Featured
            </div>
          )}

          {/* Difficulty Badge */}
          <div className={`absolute top-4 right-4 px-2 py-1 rounded text-xs font-bold border ${difficultyColors[trek.difficulty] || difficultyColors.Moderate}`}>
            {trek.difficulty}
          </div>

          {/* Price Tag */}
          <div className="absolute bottom-0 left-0 bg-primary/90 text-white px-4 py-2 rounded-tr-lg">
            <span className="font-bold">₹{trek.price.toLocaleString()}</span>
            <span className="text-xs ml-1 opacity-90">/person</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-5 flex-grow flex flex-col">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-lg font-bold text-gray-800 group-hover:text-primary transition-colors line-clamp-1">
              {trek.title}
            </h3>
            <div className="flex items-center space-x-1 bg-gray-50 px-2 py-1 rounded">
              <FiStar className="text-amber-500 fill-amber-500 text-sm" />
              <span className="text-sm font-bold text-gray-700">{trek.rating || 4.5}</span>
            </div>
          </div>

          <div className="flex items-center text-sm text-gray-500 mb-3 space-x-4">
            <div className="flex items-center">
              <FiMapPin className="text-primary mr-1" />
              <span className="truncate max-w-[100px]">{trek.location}</span>
            </div>
            <div className="flex items-center">
              <FiClock className="text-primary mr-1" />
              <span>{trek.duration.days} Days</span>
            </div>
          </div>

          <p className="text-gray-600 text-sm mb-4 line-clamp-2 leading-relaxed flex-grow">
            {stripHtml(trek.shortDescription)}
          </p>

          <div className="mt-auto border-t border-gray-100 pt-4 flex items-center justify-between">
            <span className="text-xs text-green-600 font-bold bg-green-50 px-2 py-1 rounded uppercase">
              Available Now
            </span>
            <span className="text-primary font-bold text-sm flex items-center group-hover:translate-x-1 transition-transform">
              View Details <FiArrowRight className="ml-1" />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default TrekCard;
