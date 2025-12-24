'use client';

import { motion } from 'framer-motion';
import {
  Dumbbell,
  Moon,
  Sun,
  Sparkles,
  Heart,
  Zap,
  Activity,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useDarkMode } from '@/hooks/useDarkMode';
import Link from 'next/link';

export default function HomePage() {
  const { isDark, toggleDarkMode } = useDarkMode();

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 transition-colors duration-300 overflow-hidden relative">
      {/* Animated Background */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ backgroundPosition: ['0% 0%', '100% 100%'] }}
          transition={{ duration: 20, repeat: Infinity, repeatType: 'reverse' }}
          className="absolute inset-0 opacity-30 dark:opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 50%, rgba(20,184,166,0.35) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(132,204,22,0.35) 0%, transparent 50%)',
            backgroundSize: '200% 200%',
          }}
        />
        <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-400/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-lime-400/20 rounded-full blur-3xl" />
      </div>

      {/* Header */}
      <header className="relative container mx-auto px-4 py-6">
        <div className="flex justify-between items-center backdrop-blur bg-white/60 dark:bg-slate-900/60 rounded-full px-6 py-3 border border-slate-200 dark:border-slate-700">
          <div className="flex items-center gap-3">
            <Dumbbell className="w-7 h-7 text-emerald-500" />
            <h1 className="text-xl font-bold bg-gradient-to-r from-emerald-500 to-lime-500 bg-clip-text text-transparent">
              AI Fitness Coach
            </h1>
          </div>

          <Button
            variant="outline"
            size="icon"
            onClick={toggleDarkMode}
            className="rounded-full"
          >
            {isDark ? (
              <Sun className="h-5 w-5 text-yellow-400" />
            ) : (
              <Moon className="h-5 w-5 text-emerald-500" />
            )}
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 px-5 py-2 rounded-full mb-8">
            <Sparkles className="w-4 h-4 animate-pulse" />
            AI-Driven Fitness Evolution
            <Zap className="w-4 h-4 text-lime-400 animate-pulse" />
          </div>

          <h2 className="text-6xl md:text-7xl font-black mb-6">
            <span className="text-slate-900 dark:text-white">Train Smarter with</span>
            <br />
            <span className="bg-gradient-to-r from-emerald-500 to-lime-500 bg-clip-text text-transparent">
              AI Intelligence
            </span>
          </h2>

          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto mb-10">
            Personalized workouts and nutrition plans powered by intelligent AI
            — built uniquely for your body and goals.
          </p>

          <div className="flex flex-col sm:flex-row gap-5 justify-center">
            <Link href="/form">
              <Button
                size="lg"
                className="text-lg px-10 py-7 bg-gradient-to-r from-emerald-500 to-lime-500 hover:scale-105 transition"
              >
                <Sparkles className="mr-2" />
                Start Now
              </Button>
            </Link>

            <Link href="/saved-plans">
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-10 py-7"
              >
                <Activity className="mr-2" />
                View Plans
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* About */}
        <section id="about" className="mb-24">
          <div className="bg-white/70 dark:bg-slate-900/70 backdrop-blur rounded-3xl p-12 border border-slate-200 dark:border-slate-700">
            <h3 className="text-4xl font-black mb-6 bg-gradient-to-r from-emerald-500 to-lime-500 bg-clip-text text-transparent">
              About AI Fitness Coach
            </h3>

            <p className="text-lg text-slate-700 dark:text-slate-300 mb-6">
              We use cutting-edge AI models to analyze your body metrics,
              lifestyle, and goals to generate scientifically optimized fitness
              plans.
            </p>

            <div className="flex gap-4 items-start bg-emerald-50 dark:bg-emerald-900/20 p-5 rounded-xl">
              <Heart className="text-red-500 w-6 h-6 mt-1 animate-pulse" />
              <p className="text-slate-700 dark:text-slate-300">
                Designed with long-term health, safety, and sustainability in
                mind.
              </p>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="text-center mb-20">
          <h3 className="text-4xl font-black mb-6 bg-gradient-to-r from-emerald-500 to-lime-500 bg-clip-text text-transparent">
            Let’s Connect
          </h3>
          <p className="text-xl text-slate-600 dark:text-slate-400">
            Questions or ideas? Let’s build the future of fitness together 🚀
          </p>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/60 backdrop-blur">
        <div className="container mx-auto px-4 py-10 text-center">
          <Dumbbell className="mx-auto mb-3 text-emerald-500" />
          <p className="text-slate-600 dark:text-slate-400">
            Built with ❤️ using Next.js & AI
          </p>
          <p className="text-sm text-slate-500 mt-2">
            © 2025 AI Fitness Coach
          </p>
        </div>
      </footer>
    </div>
  );
}
  