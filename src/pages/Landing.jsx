import React from 'react';
import { Link } from 'react-router-dom';

export default function Landing() {
  return (
    <div className="min-h-screen">
      {/* Guest Header */}
      <header className="absolute top-0 left-0 right-0 z-50 py-6 px-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link to="/" className="font-display text-3xl font-bold text-white tracking-tight">
            OddJobs
          </Link>
          <div className="flex gap-4">
            <Link to="/login">
              <button className="px-6 py-2 text-white font-medium hover:text-primary transition-colors">
                Log In
              </button>
            </Link>
            <Link to="/signup">
              <button className="px-6 py-2 bg-white text-black font-bold rounded-xl hover:bg-gray-100 transition-colors shadow-lg">
                Sign Up
              </button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="min-h-screen bg-hero-gradient text-white flex flex-col justify-center items-center text-center px-6 fade-in pt-20">
        <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-extrabold drop-shadow-xl leading-tight">
          Hyperlocal Tasks.
          <span className="text-accent-blue block mt-2"> Instantly Done.</span>
        </h1>

        <p className="mt-6 text-lg md:text-xl max-w-2xl opacity-90 leading-relaxed">
          Post small jobs. Discover nearby helpers. Earn credits. Build trust.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4">
          <Link to="/feed">
            <button className="px-8 py-4 bg-white text-black font-semibold rounded-xl hover-lift shadow-medium text-lg">
              Get Started
            </button>
          </Link>

          <Link to="/feed">
            <button className="px-8 py-4 glass text-white font-semibold hover-lift text-lg">
              Explore Tasks
            </button>
          </Link>
        </div>

        {/* Floating badges */}
        <div className="mt-16 flex gap-8 flex-wrap justify-center">
          <div className="glass px-6 py-3 rounded-full animate-float">
            <span className="font-display font-semibold">🚀 Fast & Easy</span>
          </div>
          <div className="glass px-6 py-3 rounded-full animate-float" style={{ animationDelay: '0.5s' }}>
            <span className="font-display font-semibold">💰 Fair Pricing</span>
          </div>
          <div className="glass px-6 py-3 rounded-full animate-float" style={{ animationDelay: '1s' }}>
            <span className="font-display font-semibold">🔒 Secure</span>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 px-6 bg-gray-900 text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-grid-white/[0.02] pointer-events-none" />
        <div className="max-w-6xl mx-auto relative z-10">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-center mb-16 fade-in">
            How <span className="text-primary">OddJobs</span> Works
          </h2>

          <div className="grid md:grid-cols-3 gap-12">
            {/* Step 1 */}
            <div className="text-center group fade-in">
              <div className="w-20 h-20 mx-auto bg-white/5 rounded-2xl flex items-center justify-center text-4xl mb-6 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300 border border-white/10">
                📝
              </div>
              <h3 className="font-display text-2xl font-bold mb-3">1. Post a Task</h3>
              <p className="text-white/60 leading-relaxed">
                Describe what you need help with, set your price, and add photos. It takes less than a minute.
              </p>
            </div>

            {/* Step 2 */}
            <div className="text-center group fade-in" style={{ animationDelay: '0.2s' }}>
              <div className="w-20 h-20 mx-auto bg-white/5 rounded-2xl flex items-center justify-center text-4xl mb-6 group-hover:bg-accent-blue/20 group-hover:scale-110 transition-all duration-300 border border-white/10">
                🤝
              </div>
              <h3 className="font-display text-2xl font-bold mb-3">2. Choose a Helper</h3>
              <p className="text-white/60 leading-relaxed">
                Review interested workers, check their ratings, and assign the best person for the job.
              </p>
            </div>

            {/* Step 3 */}
            <div className="text-center group fade-in" style={{ animationDelay: '0.4s' }}>
              <div className="w-20 h-20 mx-auto bg-white/5 rounded-2xl flex items-center justify-center text-4xl mb-6 group-hover:bg-green-500/20 group-hover:scale-110 transition-all duration-300 border border-white/10">
                ✅
              </div>
              <h3 className="font-display text-2xl font-bold mb-3">3. Get it Done</h3>
              <p className="text-white/60 leading-relaxed">
                Chat, coordinate, and pay securely through the app only when the job is complete.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Categories */}
      <section className="py-24 px-6 bg-gray-800/50 text-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-12">
            Popular Categories
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: '📦', name: 'Moving' },
              { icon: '🧹', name: 'Cleaning' },
              { icon: '🔧', name: 'Repairs' },
              { icon: '🛒', name: 'Shopping' },
              { icon: '💻', name: 'Tech Support' },
              { icon: '🎨', name: 'Painting' },
              { icon: '🌱', name: 'Gardening' },
              { icon: '🐶', name: 'Pet Care' }
            ].map((cat, i) => (
              <div key={i} className="glass p-6 rounded-xl text-center hover:bg-white/10 transition-colors cursor-pointer border border-white/5">
                <div className="text-3xl mb-2">{cat.icon}</div>
                <div className="font-bold text-sm">{cat.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-hero-gradient text-white text-center">
        <div className="max-w-4xl mx-auto fade-in">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
            Ready to Transform Your Neighborhood?
          </h2>
          <p className="text-lg md:text-xl opacity-90 mb-10">
            Join thousands of users helping each other get things done.
          </p>
          <Link to="/auth">
            <button className="px-10 py-5 bg-white text-black font-bold rounded-xl hover-lift shadow-medium text-xl">
              Sign Up Now
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
