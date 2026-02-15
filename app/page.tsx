'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function Home() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  // Launch date: March 1, 2026
  const launchDate = new Date('2026-03-01T00:00:00').getTime();

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = launchDate - now;

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [launchDate]);

  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-4 py-12 overflow-hidden">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-neutral-950 to-black opacity-50" />

      {/* Content container */}
      <div className="relative z-10 w-full max-w-6xl mx-auto space-y-12 md:space-y-16">

        {/* Hero Section */}
        <div className="text-center space-y-8 animate-fade-in">
          {/* Logo */}
          <div className="flex justify-center mb-8 animate-slide-down">
            {/* <div className="relative w-64 h-64 md:w-80 md:h-80 transition-transform duration-500 hover:scale-105">
              <Image
                src="/public/logo.png"
                alt="Curb Society Logo"
                fill
                className="object-contain drop-shadow-2xl"
                priority
              />
            </div> */}
          </div>

          {/* Main Heading */}
          <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-none animate-slide-up">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-neutral-200 to-white">
              CURB SOCIETY
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-3xl sm:text-4xl md:text-5xl font-light italic text-neutral-300 animate-slide-up animation-delay-200">
            Opening Soon
          </p>
        </div>

        {/* Countdown Timer */}
        <div className="flex justify-center animate-fade-in animation-delay-400">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 w-full max-w-3xl">
            {[
              { label: 'Days', value: timeLeft.days },
              { label: 'Hours', value: timeLeft.hours },
              { label: 'Minutes', value: timeLeft.minutes },
              { label: 'Seconds', value: timeLeft.seconds },
            ].map((item, index) => (
              <Card
                key={item.label}
                className="bg-neutral-900/50 backdrop-blur-sm border-neutral-800 p-6 md:p-8 text-center hover:bg-neutral-800/50 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-white/10 animate-pulse-subtle"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="text-4xl md:text-6xl font-bold mb-2 tabular-nums">
                  {String(item.value).padStart(2, '0')}
                </div>
                <Badge
                  variant="outline"
                  className="text-xs md:text-sm border-neutral-700 text-neutral-400 uppercase tracking-wider"
                >
                  {item.label}
                </Badge>
              </Card>
            ))}
          </div>
        </div>

        {/* Newsletter Signup Removed */}

        {/* Footer */}
        <footer className="text-center pt-12 animate-fade-in animation-delay-800">
          <p className="text-xs md:text-sm text-neutral-500 tracking-wide">
            © 2026 Curbsociety. All rights reserved.
          </p>
        </footer>
      </div>

      {/* Custom styles for animations */}
      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slide-down {
          from {
            opacity: 0;
            transform: translateY(-30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes pulse-subtle {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.95;
          }
        }

        .animate-fade-in {
          animation: fade-in 1s ease-out forwards;
        }

        .animate-slide-up {
          animation: slide-up 1s ease-out forwards;
        }

        .animate-slide-down {
          animation: slide-down 1s ease-out forwards;
        }

        .animate-pulse-subtle {
          animation: pulse-subtle 3s ease-in-out infinite;
        }

        .animation-delay-200 {
          animation-delay: 200ms;
        }

        .animation-delay-400 {
          animation-delay: 400ms;
        }

        .animation-delay-600 {
          animation-delay: 600ms;
        }

        .animation-delay-800 {
          animation-delay: 800ms;
        }
      `}</style>
    </main>
  );
}
