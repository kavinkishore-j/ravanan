import { useState, useEffect, useRef } from 'react';
import { Heart } from 'lucide-react';
import './TimelinePage.css';

interface TimelineItem {
  id: number;
  image: string;
  message: string;
}

// Replace these placeholder URLs with your actual image URLs
const timelineData: TimelineItem[] = [
  {
    id: 1,
    image: '/src/img/1.jpeg',
    message: 'Every moment with you feels like a beautiful dream come true ❤️'
  },
  {
    id: 2,
    image: '/src/img/2.jpeg',
    message: 'Your smile lights up my world brighter than a thousand suns ✨'
  },
  {
    id: 3,
    image: '/src/img/3.jpeg',
    message: 'Together we create memories that will last forever 💕'
  },
  {
    id: 4,
    image: '/src/img/4.jpeg',
    message: 'In your eyes, I started melting 🥰'
  },
  {
    id: 5,
    image: '/src/img/5.jpeg',
    message: 'Every day with you is filled with love 🌹'
  },
  {
    id: 6,
    image: '/src/img/6.jpeg',
    message: 'You are the reason my heart beats with pure happiness 💓'
  },
  {
    id: 7,
    image: '/src/img/7.jpeg',
    message: 'Forever and always, you will be my love 💖'
  }
];

const CupidCountdown = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const startDate = new Date('2024-07-26T00:00:00').getTime();
    
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const difference = now - startDate;
      
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000)
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="cupid-countdown">
      <div className="cupid-icon">💖</div>
      <h3 className="countdown-title">Time Since July 26, 2024</h3>
      <div className="countdown-grid">
        <div className="countdown-item">
          <div className="countdown-number">{timeLeft.days}</div>
          <div className="countdown-label">Days</div>
        </div>
        <div className="countdown-item">
          <div className="countdown-number">{timeLeft.hours}</div>
          <div className="countdown-label">Hours</div>
        </div>
        <div className="countdown-item">
          <div className="countdown-number">{timeLeft.minutes}</div>
          <div className="countdown-label">Minutes</div>
        </div>
        <div className="countdown-item">
          <div className="countdown-number">{timeLeft.seconds}</div>
          <div className="countdown-label">Seconds</div>
        </div>
      </div>
    </div>
  );
};

export default function TimelinePage() {
  const [visibleItems, setVisibleItems] = useState<number[]>([]);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute('data-index'));
            setVisibleItems((prev) => [...new Set([...prev, index])]);
          }
        });
      },
      { threshold: 0.1, rootMargin: '50px' }
    );

    itemRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="timeline-page">
      <div className="timeline-background"></div>

      <div className="floating-particles">
        {[...Array(25)].map((_, i) => (
          <Heart key={i} className="particle-heart" style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${i * 0.5}s`,
            fontSize: `${15 + Math.random() * 10}px`
          }} />
        ))}
      </div>

      <div className="magic-sparkles">
        {[...Array(15)].map((_, i) => (
          <div key={i} className="sparkle" style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${i * 0.3}s`
          }} />
        ))}
      </div>

      <div className="timeline-header">
        <h1 className="timeline-title">Our Love Story</h1>
        <p className="timeline-subtitle">A journey through cherished moments</p>
        <CupidCountdown />
      </div>

      <div className="timeline-container">
        <div className="timeline-line"></div>

        {timelineData.map((item, index) => (
          <div
            key={item.id}
            ref={(el) => (itemRefs.current[index] = el)}
            data-index={index}
            className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'} ${
              visibleItems.includes(index) ? 'visible' : ''
            }`}
          >
            <div className="timeline-content">
              <div className="timeline-image-wrapper">
                <div className="image-3d-frame">
                  <img src={item.image} alt={`Memory ${item.id}`} className="timeline-image" />
                  <canvas 
                    className="scratch-canvas"
                    width="300"
                    height="250"
                    onMouseMove={(e) => {
                      const canvas = e.currentTarget;
                      const rect = canvas.getBoundingClientRect();
                      const x = e.clientX - rect.left;
                      const y = e.clientY - rect.top;
                      const ctx = canvas.getContext('2d');
                      if (ctx && e.buttons === 1) {
                        ctx.globalCompositeOperation = 'destination-out';
                        ctx.beginPath();
                        ctx.arc(x, y, 20, 0, 2 * Math.PI);
                        ctx.fill();
                      }
                    }}
                    onTouchMove={(e) => {
                      const canvas = e.currentTarget;
                      const rect = canvas.getBoundingClientRect();
                      const touch = e.touches[0];
                      const x = touch.clientX - rect.left;
                      const y = touch.clientY - rect.top;
                      const ctx = canvas.getContext('2d');
                      if (ctx) {
                        ctx.globalCompositeOperation = 'destination-out';
                        ctx.beginPath();
                        ctx.arc(x, y, 20, 0, 2 * Math.PI);
                        ctx.fill();
                      }
                    }}
                    ref={(canvas) => {
                      if (canvas) {
                        const ctx = canvas.getContext('2d');
                        if (ctx) {
                          const gradient = ctx.createRadialGradient(150, 125, 0, 150, 125, 200);
                          gradient.addColorStop(0, '#1a1a1a');
                          gradient.addColorStop(0.5, '#000000');
                          gradient.addColorStop(1, '#0a0a0a');
                          ctx.fillStyle = gradient;
                          ctx.fillRect(0, 0, 300, 250);
                          ctx.shadowColor = '#333';
                          ctx.shadowBlur = 15;
                          ctx.fillRect(0, 0, 300, 250);
                        }
                      }
                    }}
                  />
                </div>
                <div className="image-glow"></div>
              </div>

              <div className="timeline-message-wrapper">
                <div className="timeline-message">
                  <Heart className="message-heart" />
                  <p>{item.message}</p>
                </div>
              </div>

              <div className="timeline-marker">
                <div className="marker-pulse"></div>
                <Heart className="marker-heart" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="timeline-footer">
        <div className="footer-hearts">
          {[...Array(5)].map((_, i) => (
            <Heart key={i} className="footer-heart" />
          ))}
        </div>
        <p className="footer-message">Happy Valentine's Day, Alazghiiiiii</p>
      </div>
    </div>
  );
}