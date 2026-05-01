'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Instagram, Mail, MessageCircle, Search, ShoppingBag, X, Menu, Play } from 'lucide-react';

// ==============================================================================
// SHILPOKOTHA WEBSITE - PRODUCTION READY
// ==============================================================================

export default function ShilpoKothaWebsite() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeCreator, setActiveCreator] = useState(0);
  const [emailInput, setEmailInput] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const creators = [
    {
      name: 'Munzereen Shahid',
      role: 'Storyteller & Illustrator',
      image: '🎨',
      description: 'Creating narratives through art and journaling',
      collection: 'Munzereen\'s Creative Sketches'
    },
    {
      name: 'Antik Mahmud',
      role: 'Illustrator & Designer',
      image: '✏️',
      description: 'Drawing imagination into existence',
      collection: 'Antik\'s Urban Sketches'
    },
    {
      name: 'Sunhere',
      role: 'Content Creator & Educator',
      image: '📚',
      description: 'Building communities through creativity',
      collection: 'Sunhere\'s Study Guides'
    }
  ];

  const collections = [
    {
      title: 'ShilpoVerse Bundle',
      subtitle: 'Ultimate Creative Experience',
      icon: '✨',
      description: 'Write. Plan. Sketch. Create. Grow. All in one sustainable universe.',
      image: '📦'
    },
    {
      title: 'Bunon-Khata',
      subtitle: 'Eco-Notebooks',
      icon: '📓',
      description: 'Hand-stitched notebooks inspired by Nakshikatha stories',
      image: '📔'
    },
    {
      title: 'ShilpoDiary',
      subtitle: 'Planners & Journals',
      icon: '📅',
      description: 'Bilingual layout for mindful living and goal planning',
      image: '📖'
    },
    {
      title: 'SketchBooks',
      subtitle: 'For Artists',
      icon: '🎨',
      description: '160-200 GSM premium paper for every creative stroke',
      image: '🎭'
    },
    {
      title: 'Bag Series',
      subtitle: 'Carry Culture',
      icon: '🎒',
      description: 'Sustainable bags inspired by Bengali artistry',
      image: '👜'
    },
    {
      title: 'Shilpo Sippies',
      subtitle: 'Eco Bottles',
      icon: '🌿',
      description: 'Premium stainless steel for mindful hydration',
      image: '🍵'
    }
  ];

  const blogPosts = [
    {
      title: 'The Art of Mindful Journaling',
      excerpt: 'Discover how journaling transforms creativity into clarity',
      category: 'Journaling',
      readTime: '5 min read'
    },
    {
      title: 'Sustainable Creativity: Create Without Guilt',
      excerpt: 'Eco-conscious product design for conscious creators',
      category: 'Sustainability',
      readTime: '8 min read'
    },
    {
      title: 'Creator Spotlight: Antik\'s Sketching Journey',
      excerpt: 'How a young illustrator found his voice through ShilpoKotha',
      category: 'Interviews',
      readTime: '6 min read'
    },
    {
      title: 'From Seed to Story: Growing Your Year',
      excerpt: 'Planting intentions through sustainable products',
      category: 'Lifestyle',
      readTime: '7 min read'
    }
  ];

  const galleryItems = [
    { type: 'image', alt: 'Aesthetic desk setup with notebooks' },
    { type: 'image', alt: 'Journaling moments in café' },
    { type: 'image', alt: 'Creator lifestyle photography' },
    { type: 'image', alt: 'Student study aesthetics' },
    { type: 'image', alt: 'Sustainable workspace' },
    { type: 'image', alt: 'Creative journaling session' },
    { type: 'image', alt: 'Product flat lay styling' },
    { type: 'image', alt: 'Community workshop moments' },
  ];

  return (
    <div className="w-full overflow-hidden bg-white text-gray-900">
      {/* ========== NAVIGATION ========== */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed w-full z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/80 backdrop-blur-xl shadow-sm'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2 cursor-pointer"
            >
              <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center text-white font-bold">
                ✦
              </div>
              <div>
                <p className="text-lg font-serif font-bold text-gray-900">ShilpoKotha</p>
                <p className="text-xs text-orange-600 font-semibold">by Aarong</p>
              </div>
            </motion.div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              {['Collections', 'Creators', 'About', 'Blog', 'ShilpoCircle'].map((item) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  whileHover={{ color: '#f97316' }}
                  className="text-sm font-medium text-gray-700 transition-colors cursor-pointer"
                >
                  {item}
                </motion.a>
              ))}
            </div>

            {/* Right Icons */}
            <div className="flex items-center gap-4">
              <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                <Search size={20} className="text-gray-700" />
              </motion.button>
              <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                <ShoppingBag size={20} className="text-gray-700" />
              </motion.button>
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t border-gray-100"
            >
              <div className="px-4 py-4 space-y-4">
                {['Collections', 'Creators', 'About', 'Blog', 'ShilpoCircle'].map((item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    className="block text-sm font-medium text-gray-700 hover:text-orange-600"
                  >
                    {item}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* ========== HERO SECTION ========== */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-white to-sage-50 opacity-60" />
        
        {/* Decorative elements */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="absolute top-20 right-10 w-64 h-64 bg-orange-200/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          className="absolute bottom-10 left-10 w-96 h-96 bg-sage-200/10 rounded-full blur-3xl"
        />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="space-y-6"
          >
            {/* Small label */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="inline-block"
            >
              <span className="px-4 py-2 bg-orange-100/50 text-orange-700 rounded-full text-xs font-semibold tracking-wide">
                PREMIUM SUSTAINABLE CREATIVITY
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-5xl md:text-7xl font-serif font-bold text-gray-900 leading-tight"
            >
              Create Your Own{' '}
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-700"
              >
                Kotha
              </motion.span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed"
            >
              Where creativity, culture, and mindful living come together. Every product tells a story of Bengali heritage and modern South Asian consciousness.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-orange-600 text-white rounded-xl font-semibold hover:bg-orange-700 transition-colors flex items-center gap-2 group"
              >
                Explore Collections
                <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 border-2 border-gray-300 text-gray-900 rounded-xl font-semibold hover:border-gray-400 transition-colors flex items-center gap-2"
              >
                <Play size={18} />
                Join ShilpoCircle
              </motion.button>
            </motion.div>

            {/* Scan QR Button */}
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              whileHover={{ scale: 1.05 }}
              className="mt-8 inline-flex items-center gap-2 text-gray-600 hover:text-orange-600 transition-colors"
            >
              📱 Scan Your Story
            </motion.button>
          </motion.div>

          {/* Hero Image Area - Placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 1 }}
            className="mt-16 md:mt-20"
          >
            <div className="relative h-96 md:h-96 rounded-2xl overflow-hidden shadow-2xl">
              <div className="w-full h-full bg-gradient-to-br from-sage-100 to-orange-100 flex items-center justify-center">
                <div className="text-center">
                  <p className="text-6xl mb-4">📦</p>
                  <p className="text-gray-600 font-medium">ShilpoVerse - Ultimate Creative Bundle</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ========== FEATURED COLLECTIONS ========== */}
      <section id="collections" className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
              Premium Collections
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Carefully curated collections for creators, students, and mindful living enthusiasts
            </p>
          </motion.div>

          {/* Collections Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {collections.map((collection, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="group relative bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 border border-gray-100 hover:border-orange-200 hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden"
              >
                {/* Background glow on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-orange-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="relative z-10">
                  {/* Icon */}
                  <div className="text-5xl mb-4">{collection.icon}</div>

                  {/* Image placeholder */}
                  <div className="mb-6 h-48 bg-gradient-to-br from-gray-100 to-gray-50 rounded-xl flex items-center justify-center text-4xl">
                    {collection.image}
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-serif font-bold text-gray-900 mb-2">
                    {collection.title}
                  </h3>
                  <p className="text-orange-600 text-sm font-semibold mb-3">
                    {collection.subtitle}
                  </p>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6">
                    {collection.description}
                  </p>

                  {/* CTA */}
                  <motion.button
                    whileHover={{ x: 4 }}
                    className="inline-flex items-center gap-2 text-orange-600 font-semibold text-sm hover:text-orange-700 transition-colors"
                  >
                    Explore <ChevronRight size={16} />
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== CREATORS SECTION ========== */}
      <section id="creators" className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-sage-50 to-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
              Creator Collaborations
            </h2>
            <p className="text-gray-600 text-lg">
              Meet the visionaries behind ShilpoKotha
            </p>
          </motion.div>

          {/* Active Creator Detail */}
          <motion.div
            key={activeCreator}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl overflow-hidden shadow-lg mb-12 border border-gray-100"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8 md:p-12">
              {/* Creator Image Area */}
              <div className="flex items-center justify-center bg-gradient-to-br from-orange-100 to-sage-100 rounded-xl min-h-96">
                <div className="text-center">
                  <p className="text-9xl">{creators[activeCreator].image}</p>
                </div>
              </div>

              {/* Creator Info */}
              <div className="flex flex-col justify-center space-y-6">
                <div>
                  <p className="text-orange-600 text-sm font-semibold mb-2">FEATURED CREATOR</p>
                  <h3 className="text-4xl font-serif font-bold text-gray-900 mb-2">
                    {creators[activeCreator].name}
                  </h3>
                  <p className="text-xl text-gray-600">{creators[activeCreator].role}</p>
                </div>

                <p className="text-gray-600 leading-relaxed text-lg">
                  {creators[activeCreator].description}
                </p>

                <div className="bg-orange-50 rounded-xl p-6 border border-orange-100">
                  <p className="text-sm text-orange-700 font-semibold mb-1">EXCLUSIVE COLLECTION</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {creators[activeCreator].collection}
                  </p>
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 bg-orange-600 text-white rounded-xl font-semibold hover:bg-orange-700 transition-colors w-fit"
                >
                  View Collection
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Creator Selector */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {creators.map((creator, index) => (
              <motion.button
                key={index}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveCreator(index)}
                className={`px-8 py-4 rounded-xl font-semibold transition-all duration-300 ${
                  activeCreator === index
                    ? 'bg-orange-600 text-white shadow-lg'
                    : 'bg-white border-2 border-gray-200 text-gray-900 hover:border-orange-300'
                }`}
              >
                {creator.name}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* ========== QR EXPERIENCE SECTION ========== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
          >
            {/* QR Visual */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="flex items-center justify-center"
            >
              <div className="relative w-80 h-80 bg-gradient-to-br from-sage-100 to-orange-100 rounded-3xl flex items-center justify-center shadow-lg">
                <div className="w-64 h-64 bg-white rounded-2xl border-8 border-gray-200 flex items-center justify-center text-6xl">
                  📱
                </div>
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute top-6 right-6 w-16 h-16 bg-orange-400 rounded-full flex items-center justify-center text-white font-bold text-sm"
                >
                  SCAN
                </motion.div>
              </div>
            </motion.div>

            {/* QR Content */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div>
                <h2 className="text-4xl font-serif font-bold text-gray-900 mb-4">
                  Unlock Your Story
                </h2>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Every ShilpoKotha product comes with a unique QR code that connects your physical item to digital storytelling. Scan to discover creator insights, journaling prompts, and join our community.
                </p>
              </div>

              <div className="space-y-4">
                {[
                  { icon: '📖', title: 'Creator Stories', desc: 'Behind the product narratives' },
                  { icon: '🎯', title: 'Journaling Prompts', desc: 'Curated creative challenges' },
                  { icon: '🌱', title: 'Sustainability Info', desc: 'Learn our eco journey' },
                  { icon: '👥', title: 'Community Access', desc: 'Join ShilpoCircle' }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex gap-4 items-start p-4 rounded-xl hover:bg-orange-50 transition-colors"
                  >
                    <span className="text-3xl">{item.icon}</span>
                    <div>
                      <p className="font-semibold text-gray-900">{item.title}</p>
                      <p className="text-gray-600 text-sm">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ========== MEMBERSHIP SECTION ========== */}
      <section id="shilpocircle" className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-900 via-gray-900 to-orange-950 text-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
              ShilpoCircle Membership
            </h2>
            <p className="text-xl text-orange-200 max-w-2xl mx-auto">
              Join our exclusive community of creators, collectors, and conscious consumers
            </p>
          </motion.div>

          {/* Membership Tiers */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Artisan',
                price: 'Free',
                benefits: ['Monthly newsletter', 'QR exclusive content', 'Community access', '10% first purchase']
              },
              {
                name: 'Creator',
                price: '₹499/mo',
                benefits: ['Everything in Artisan', 'Creator interviews', 'Workshop invitations', '20% always', 'Early access'],
                featured: true
              },
              {
                name: 'Patron',
                price: '₹999/mo',
                benefits: ['Everything in Creator', 'Limited editions', 'Personal stories', 'Priority support', 'Annual gift']
              }
            ].map((tier, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className={`rounded-2xl p-8 border transition-all duration-300 ${
                  tier.featured
                    ? 'bg-gradient-to-br from-orange-500 to-orange-600 border-orange-400 shadow-2xl scale-105 md:scale-110'
                    : 'bg-white/10 border-white/20 hover:bg-white/15'
                }`}
              >
                <h3 className="text-2xl font-serif font-bold mb-2">{tier.name}</h3>
                <p className={`text-3xl font-bold mb-6 ${tier.featured ? 'text-white' : 'text-orange-300'}`}>
                  {tier.price}
                </p>
                <ul className="space-y-3 mb-8">
                  {tier.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm">
                      <span className="w-2 h-2 bg-current rounded-full" />
                      {benefit}
                    </li>
                  ))}
                </ul>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-full py-3 rounded-lg font-semibold transition-all ${
                    tier.featured
                      ? 'bg-white text-orange-600 hover:bg-gray-100'
                      : 'bg-white/20 text-white hover:bg-white/30 border border-white/30'
                  }`}
                >
                  Join Now
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== GALLERY SECTION ========== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
              Creator Gallery
            </h2>
            <p className="text-gray-600 text-lg">
              Aesthetic moments from our ShilpoKotha community
            </p>
          </motion.div>

          {/* Masonry Gallery */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-max">
            {galleryItems.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className={`group relative bg-gradient-to-br rounded-xl overflow-hidden cursor-pointer ${
                  [0, 5].includes(index)
                    ? 'sm:col-span-2 lg:row-span-2'
                    : ''
                } ${
                  index % 3 === 0
                    ? 'from-sage-100 to-sage-50'
                    : index % 3 === 1
                    ? 'from-orange-100 to-orange-50'
                    : 'from-amber-100 to-amber-50'
                }`}
              >
                <div className="aspect-square flex items-center justify-center text-5xl md:text-6xl">
                  {['📓', '☕', '✏️', '🎨', '📚', '🌱', '📸', '✨'][index % 8]}
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-end">
                  <div className="w-full p-4 bg-gradient-to-t from-black/60 to-transparent text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <p className="text-sm font-semibold">{item.alt}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== SUSTAINABILITY SECTION ========== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-emerald-50 to-sage-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
              Grow Your Year
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Our commitment to sustainable creativity and conscious consumption
            </p>
          </motion.div>

          {/* Sustainability Features */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
            {/* Left - Content */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              {[
                {
                  title: 'Seed-Paper Products',
                  desc: 'Plant your used notebooks and watch them grow into wildflowers'
                },
                {
                  title: 'Eco-Conscious Materials',
                  desc: '100% recycled and sustainable materials in every product'
                },
                {
                  title: 'Zero-Waste Packaging',
                  desc: 'Compostable, handcrafted packaging made with purpose'
                },
                {
                  title: 'Community Impact',
                  desc: '5% of profits support local artisan communities'
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="p-6 rounded-xl bg-white border border-emerald-100 hover:shadow-lg transition-shadow"
                >
                  <h3 className="text-xl font-serif font-bold text-gray-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600">{item.desc}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* Right - Visual */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="flex items-center justify-center"
            >
              <div className="relative w-96 h-96 rounded-3xl overflow-hidden shadow-2xl">
                <div className="w-full h-full bg-gradient-to-br from-emerald-200 to-sage-200 flex flex-col items-center justify-center text-center p-8">
                  <p className="text-7xl mb-4">🌱</p>
                  <h3 className="text-2xl font-serif font-bold text-gray-900 mb-2">
                    Plant Your Story
                  </h3>
                  <p className="text-gray-700 text-sm">
                    Every product becomes part of nature
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ========== BLOG SECTION ========== */}
      <section id="blog" className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
              CreatorJournal
            </h2>
            <p className="text-gray-600 text-lg">
              Stories, insights, and inspiration for the modern creator
            </p>
          </motion.div>

          {/* Blog Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {blogPosts.map((post, index) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="group cursor-pointer"
              >
                <div className="mb-6 h-64 bg-gradient-to-br rounded-2xl overflow-hidden"
                  style={{
                    background: [
                      'linear-gradient(135deg, #fed7aa 0%, #fca5a5 100%)',
                      'linear-gradient(135deg, #a7f3d0 0%, #bfdbfe 100%)',
                      'linear-gradient(135deg, #fecaca 0%, #fbbf24 100%)',
                      'linear-gradient(135deg, #c7d2fe 0%, #e9d5ff 100%)'
                    ][index % 4]
                  }}
                >
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-sm">
                    <span className="text-orange-600 font-semibold">{post.category}</span>
                    <span className="text-gray-400">•</span>
                    <span className="text-gray-600">{post.readTime}</span>
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-gray-900 group-hover:text-orange-600 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {post.excerpt}
                  </p>
                  <motion.button
                    whileHover={{ x: 4 }}
                    className="inline-flex items-center gap-2 text-orange-600 font-semibold mt-4"
                  >
                    Read Article <ChevronRight size={16} />
                  </motion.button>
                </div>
              </motion.article>
            ))}
          </div>

          {/* View All Button */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 border-2 border-orange-600 text-orange-600 rounded-xl font-semibold hover:bg-orange-50 transition-colors"
            >
              View All Articles
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* ========== NEWSLETTER SECTION ========== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-orange-600 to-orange-700 text-white">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-4xl font-serif font-bold">
              Stay Inspired
            </h2>
            <p className="text-orange-100 text-lg">
              Get weekly journaling prompts, creator stories, and exclusive offers delivered to your inbox
            </p>

            {/* Newsletter Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <input
                type="email"
                placeholder="your.email@example.com"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                className="flex-1 px-6 py-4 rounded-xl bg-white/20 backdrop-blur text-white placeholder:text-white/60 border border-white/30 focus:outline-none focus:border-white/60 transition-colors"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white text-orange-600 rounded-xl font-semibold hover:bg-gray-100 transition-colors"
              >
                Subscribe
              </motion.button>
            </motion.div>

            <p className="text-sm text-orange-100">
              No spam. Just stories worth reading. Unsubscribe anytime.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ========== FOOTER ========== */}
      <footer className="bg-gray-900 text-gray-300 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            {/* Brand */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-orange-600 rounded-full flex items-center justify-center text-white font-bold">
                  ✦
                </div>
                <div>
                  <p className="font-serif font-bold text-white">ShilpoKotha</p>
                  <p className="text-xs text-orange-500">by Aarong</p>
                </div>
              </div>
              <p className="text-sm text-gray-400 leading-relaxed mb-6">
                Every piece of art tells a story of creativity, culture, and mindful living
              </p>
              <div className="flex gap-4">
                {[{ icon: Instagram, label: 'Instagram' }, { icon: Mail, label: 'Email' }, { icon: MessageCircle, label: 'WhatsApp' }].map((social, i) => (
                  <motion.a
                    key={i}
                    whileHover={{ scale: 1.1 }}
                    href="#"
                    className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-orange-600 transition-colors"
                  >
                    <social.icon size={18} />
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Quick Links */}
            {[
              { title: 'Collections', links: ['All Products', 'New Arrivals', 'Bundle Offers', 'Seasonal'] },
              { title: 'Community', links: ['ShilpoCircle', 'Creators', 'Blog', 'Events'] },
              { title: 'Support', links: ['About Us', 'Sustainability', 'FAQs', 'Contact'] }
            ].map((section, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <h4 className="font-semibold text-white mb-4">{section.title}</h4>
                <ul className="space-y-2">
                  {section.links.map((link, i) => (
                    <li key={i}>
                      <a href="#" className="text-sm text-gray-400 hover:text-orange-500 transition-colors">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Bottom */}
          <div className="border-t border-gray-800 pt-8">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
              <p className="text-sm text-gray-400">
                © 2024 ShilpoKotha by Aarong. All rights reserved.
              </p>
              <div className="flex gap-6">
                <a href="#" className="text-sm text-gray-400 hover:text-orange-500 transition-colors">
                  Privacy
                </a>
                <a href="#" className="text-sm text-gray-400 hover:text-orange-500 transition-colors">
                  Terms
                </a>
                <a href="#" className="text-sm text-gray-400 hover:text-orange-500 transition-colors">
                  Cookies
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Scroll to top button */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: isScrolled ? 1 : 0 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 w-12 h-12 bg-orange-600 text-white rounded-full flex items-center justify-center hover:bg-orange-700 transition-colors shadow-lg z-40 cursor-pointer"
      >
        ↑
      </motion.button>
    </div>
  );
}
