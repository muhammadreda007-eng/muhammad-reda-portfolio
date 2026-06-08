'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useInView, AnimatePresence } from 'framer-motion';
import {
  TrendingUp,
  Users,
  FileText,
  Target,
  BarChart3,
  Palette,
  Megaphone,
  Share2,
  Monitor,
  PenTool,
  BarChart2,
  Camera,
  Video,
  Scissors,
  ChevronLeft,
  ChevronRight,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  Menu,
  X,
  ArrowUpRight,
  Sparkles,
  Zap,
  Award,
  Star
} from 'lucide-react';

// Navigation Component
function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Work', href: '#work' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'glass py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <motion.a
          href="#"
          className="relative group"
          whileHover={{ scale: 1.05 }}
        >
          <span className="font-display text-2xl font-semibold text-gold-500">MR</span>
          <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gold-500 group-hover:w-full transition-all duration-300" />
        </motion.a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item, index) => (
            <motion.a
              key={item.name}
              href={item.href}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative text-sm text-gray-300 hover:text-gold-500 transition-colors group"
            >
              {item.name}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold-500 group-hover:w-full transition-all duration-300" />
            </motion.a>
          ))}
          <motion.a
            href="#contact"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-2.5 bg-gold-500 text-black font-medium text-sm rounded-full hover:bg-gold-400 transition-colors"
          >
            Hire Me
          </motion.a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass mt-4 mx-4 rounded-2xl overflow-hidden"
          >
            <div className="p-6 flex flex-col gap-4">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-gray-300 hover:text-gold-500 transition-colors py-2"
                >
                  {item.name}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="px-6 py-3 bg-gold-500 text-black font-medium text-center rounded-full"
              >
                Hire Me
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

// Hero Section
function HeroSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section
      ref={ref}
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black to-black/90" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl" />
      </div>

      {/* Animated Grid */}
      <div className="absolute inset-0 opacity-10">
        <div className="h-full w-full" style={{
          backgroundImage: 'linear-gradient(rgba(200,169,107,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(200,169,107,0.1) 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }} />
      </div>

      <motion.div
        style={{ y, opacity }}
        className="relative z-10 max-w-7xl mx-auto px-6 py-32 text-center"
      >
        {/* Floating Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-8 flex justify-center"
        >
          <div className="relative">
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="w-40 h-40 md:w-48 md:h-48 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 p-1 shadow-2xl"
            >
              <div className="w-full h-full rounded-full bg-black overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Muhammad Reda - Marketing Specialist"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
            <div className="absolute -inset-4 rounded-full bg-gold-500/10 blur-xl -z-10" />
            <div className="absolute -inset-8 rounded-full bg-gold-500/5 blur-2xl -z-20" />
          </div>
        </motion.div>

        {/* Name */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <p className="text-gold-500 text-sm md:text-base tracking-[0.3em] uppercase mb-4 font-medium">
            Marketing Specialist
          </p>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold mb-6">
            <span className="text-white">Muhammad </span>
            <span className="text-gradient gold-text-glow">Reda</span>
          </h1>
        </motion.div>

        {/* Headline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mb-8"
        >
          <p className="text-2xl md:text-3xl lg:text-4xl font-display text-gray-300 mb-4">
            Growth Strategist
          </p>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Helping brands grow through strategic marketing, content creation, and performance-driven campaigns.
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <motion.a
            href="#work"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group px-8 py-4 bg-gold-500 text-black font-semibold rounded-full flex items-center gap-2 hover:bg-gold-400 transition-all"
          >
            View My Work
            <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 border border-gold-500/50 text-gold-500 font-semibold rounded-full hover:bg-gold-500/10 transition-all"
          >
            Contact Me
          </motion.a>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 border-2 border-gold-500/50 rounded-full flex items-start justify-center p-1"
          >
            <motion.div
              animate={{ opacity: [1, 0], y: [0, 12] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-gold-500 rounded-full"
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}

// Animated Counter Component
function AnimatedCounter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isInView) {
      const duration = 2000;
      const steps = 60;
      const stepValue = value / steps;
      let current = 0;
      const timer = setInterval(() => {
        current += stepValue;
        if (current >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);
      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return <span ref={ref}>{count}{suffix}</span>;
}

// About Section
function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const stats = [
    { value: 4, suffix: '+', label: 'Major Brands Managed', icon: Award },
    { value: 100, suffix: '+', label: 'Content Pieces Produced', icon: FileText },
    { value: 20, suffix: '+', label: 'Marketing Campaigns', icon: Target },
  ];

  return (
    <section id="about" className="py-24 md:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-950/50 to-black" />
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold-500/50 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold-500/50 to-transparent" />
      </div>

      <div ref={ref} className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Profile Image & Quick Stats */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative">
              {/* Main Profile Image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative z-10"
              >
                <div className="w-full max-w-md mx-auto aspect-[4/5] rounded-3xl overflow-hidden glass p-2">
                  <img
                    src="https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=600"
                    alt="Muhammad Reda - Marketing Specialist"
                    className="w-full h-full object-cover rounded-2xl"
                  />
                </div>
                <div className="absolute -inset-4 bg-gradient-to-br from-gold-500/20 to-transparent rounded-3xl blur-2xl -z-10" />
              </motion.div>

              {/* Floating Stats Cards */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="absolute -bottom-4 -right-4 glass p-4 rounded-2xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gold-500/20 flex items-center justify-center">
                    <Award className="w-5 h-5 text-gold-500" />
                  </div>
                  <div>
                    <p className="text-2xl font-display font-bold text-white">4+</p>
                    <p className="text-xs text-gray-400">Brands Managed</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="absolute -top-4 -left-4 glass p-4 rounded-2xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gold-500/20 flex items-center justify-center">
                    <FileText className="w-5 h-5 text-gold-500" />
                  </div>
                  <div>
                    <p className="text-2xl font-display font-bold text-white">100+</p>
                    <p className="text-xs text-gray-400">Content Pieces</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              className="inline-block px-4 py-2 rounded-full glass-gold text-gold-500 text-sm font-medium mb-6"
            >
              About Me
            </motion.span>

            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
              <span className="text-white">Crafting </span>
              <span className="text-gold-500">Marketing Success</span>
              <span className="text-white"> Stories</span>
            </h2>

            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              I&apos;m a professional marketing specialist with extensive experience in
              <span className="text-gold-400"> content strategy</span>,
              <span className="text-gold-400"> social media management</span>,
              <span className="text-gold-400"> campaign planning</span>,
              <span className="text-gold-400"> market analysis</span>, and
              <span className="text-gold-400"> brand growth</span>.
            </p>

            <p className="text-gray-500 leading-relaxed mb-8">
              My approach combines data-driven insights with creative storytelling to help brands connect with their audience and achieve measurable results. I believe in building long-term partnerships and delivering value at every touchpoint.
            </p>

            {/* Additional Stats */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className="text-center p-4 rounded-xl bg-gray-900/50 border border-gray-800/50"
                >
                  <stat.icon className="w-6 h-6 text-gold-500 mx-auto mb-2" />
                  <p className="text-2xl font-display font-bold text-white">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="text-xs text-gray-400 mt-1">{stat.label}</p>
                </motion.div>
              ))}
            </div>

            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 text-gold-500 font-medium group"
            >
              Let&apos;s work together
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// Services Section
function ServicesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const services = [
    {
      icon: Target,
      title: 'Marketing Strategy',
      description: 'Comprehensive marketing plans aligned with business goals and market opportunities.',
    },
    {
      icon: Share2,
      title: 'Social Media Management',
      description: 'Strategic content creation and community management across all platforms.',
    },
    {
      icon: PenTool,
      title: 'Content Creation',
      description: 'Engaging visual and written content that resonates with your target audience.',
    },
    {
      icon: TrendingUp,
      title: 'Performance Marketing',
      description: 'Data-driven campaigns that maximize ROI and drive measurable growth.',
    },
    {
      icon: BarChart3,
      title: 'Market Analysis',
      description: 'In-depth research and insights to inform strategic decision-making.',
    },
    {
      icon: Palette,
      title: 'Brand Positioning',
      description: 'Defining and communicating your unique value proposition effectively.',
    },
  ];

  return (
    <section id="services" className="py-24 md:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-950/50 to-black" />

      <div ref={ref} className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full glass-gold text-gold-500 text-sm font-medium mb-6">
            Services
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
            <span className="text-white">What I </span>
            <span className="text-gold-500">Offer</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Comprehensive marketing solutions tailored to elevate your brand and drive sustainable growth.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              className="group relative"
            >
              <div className="glass p-8 rounded-2xl h-full hover:glass-gold transition-all duration-500 relative overflow-hidden">
                {/* Hover Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-gold-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-xl bg-gold-500/10 flex items-center justify-center mb-6 group-hover:bg-gold-500/20 group-hover:scale-110 transition-all duration-300">
                    <service.icon className="w-7 h-7 text-gold-500" />
                  </div>

                  <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-gold-400 transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-gray-400 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* Bottom Accent */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-gold-500/0 via-gold-500/50 to-gold-500/0 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Case Studies Section
function CaseStudiesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const projects = [
    {
      title: 'Al Captain Cars',
      category: 'Marketing Strategy',
      tags: ['Content Planning', 'Brand Growth'],
      challenge: 'Needed to establish digital presence and attract qualified leads in a competitive automotive market.',
      solution: 'Developed a comprehensive content strategy showcasing inventory and building trust through educational content.',
      results: '300% increase in qualified leads and established market position.',
      image: 'https://images.pexels.com/photos/3806289/pexels-photo-3806289.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      title: 'Soul Cafe',
      category: 'Brand Positioning',
      tags: ['Content Creation', 'Audience Engagement'],
      challenge: 'New luxury cafe needed to attract premium clientele and build brand awareness.',
      solution: 'Created sophisticated visual identity and content showcasing the unique atmosphere and offerings.',
      results: 'Built strong social following and established as premium destination.',
      image: 'https://images.pexels.com/photos/1417836/pexels-photo-1417836.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      title: 'Khayal Cafe',
      category: 'Campaign Management',
      tags: ['Creative Direction', 'Social Growth'],
      challenge: 'Local cafe looking to expand reach and increase foot traffic.',
      solution: 'Launched targeted social campaigns with compelling visuals and community engagement.',
      results: '250% increase in social engagement and significant foot traffic growth.',
      image: 'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      title: 'AGC Auto',
      category: 'Lead Generation',
      tags: ['Performance Analysis', 'Conversion Optimization'],
      challenge: 'Automotive business needing consistent lead flow and improved conversion rates.',
      solution: 'Implemented data-driven ad campaigns with optimized targeting and landing pages.',
      results: '400% ROI on ad spend with consistent qualified lead generation.',
      image: 'https://images.pexels.com/photos/159293/cars-traffic-highway-jam-159293.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
  ];

  return (
    <section id="work" className="py-24 md:py-32 relative">
      <div ref={ref} className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full glass-gold text-gold-500 text-sm font-medium mb-6">
            Portfolio
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
            <span className="text-white">Featured </span>
            <span className="text-gold-500">Case Studies</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Real results for real businesses. Explore how I&apos;ve helped brands achieve their marketing goals.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.15 }}
              className="group relative"
            >
              <div className="glass rounded-3xl overflow-hidden gold-glow">
                {/* Project Header */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                  <div className="absolute inset-0 flex items-end justify-start p-6">
                    <div>
                      <div className="w-12 h-12 rounded-xl bg-gold-500/20 backdrop-blur-sm flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-500">
                        <Sparkles className="w-6 h-6 text-gold-500" />
                      </div>
                      <h3 className="text-2xl font-display font-bold text-white">{project.title}</h3>
                    </div>
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-8">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full text-xs font-medium bg-gold-500/10 text-gold-500"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="space-y-4">
                    <div>
                      <p className="text-gold-500 text-sm font-medium mb-1">Challenge</p>
                      <p className="text-gray-400 text-sm">{project.challenge}</p>
                    </div>
                    <div>
                      <p className="text-gold-500 text-sm font-medium mb-1">Solution</p>
                      <p className="text-gray-400 text-sm">{project.solution}</p>
                    </div>
                    <div>
                      <p className="text-gold-500 text-sm font-medium mb-1">Results</p>
                      <p className="text-white text-sm font-medium">{project.results}</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Skills Section
function SkillsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const skills = [
    { name: 'Marketing Strategy', icon: Target },
    { name: 'Content Marketing', icon: FileText },
    { name: 'Meta Ads', icon: Megaphone },
    { name: 'Google Ads', icon: BarChart2 },
    { name: 'Branding', icon: Palette },
    { name: 'Market Research', icon: BarChart3 },
    { name: 'Copywriting', icon: PenTool },
    { name: 'Marketing Analytics', icon: TrendingUp },
    { name: 'Canva', icon: Monitor },
    { name: 'Photoshop', icon: Camera },
    { name: 'Premiere Pro', icon: Video },
    { name: 'CapCut', icon: Scissors },
  ];

  return (
    <section id="skills" className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-950/30 to-black" />

      <div ref={ref} className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full glass-gold text-gold-500 text-sm font-medium mb-6">
            Expertise
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
            <span className="text-white">Skills & </span>
            <span className="text-gold-500">Tools</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A comprehensive toolkit for delivering exceptional marketing results.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: index * 0.05, type: 'spring', stiffness: 200 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="group"
            >
              <div className="glass p-6 rounded-2xl text-center hover:glass-gold transition-all duration-300 cursor-default">
                <div className="w-12 h-12 mx-auto rounded-xl bg-gold-500/10 flex items-center justify-center mb-3 group-hover:bg-gold-500/20 transition-colors">
                  <skill.icon className="w-6 h-6 text-gold-500" />
                </div>
                <p className="text-sm text-gray-300 group-hover:text-white transition-colors">
                  {skill.name}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Testimonials Section
function TestimonialsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [current, setCurrent] = useState(0);

  const testimonials = [
    {
      name: 'Ahmed Khalil',
      role: 'Owner, Al Captain Cars',
      content: 'Muhammad transformed our digital presence completely. His strategic approach to content and marketing helped us reach our target audience effectively. The results exceeded our expectations.',
      rating: 5,
    },
    {
      name: 'Sara Mansour',
      role: 'Founder, Soul Cafe',
      content: 'Working with Muhammad was a game-changer for our brand. He understood our vision perfectly and translated it into compelling content that resonates with our premium clientele.',
      rating: 5,
    },
    {
      name: 'Omar Hassan',
      role: 'Manager, AGC Auto',
      content: 'The lead generation campaigns Muhammad created delivered incredible ROI. His data-driven approach and attention to detail made all the difference in achieving our growth targets.',
      rating: 5,
    },
  ];

  const next = () => setCurrent((c) => (c + 1) % testimonials.length);
  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-24 md:py-32 relative">
      <div ref={ref} className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full glass-gold text-gold-500 text-sm font-medium mb-6">
            Testimonials
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
            <span className="text-white">Client </span>
            <span className="text-gold-500">Stories</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          className="relative"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
              className="glass p-12 rounded-3xl gold-glow"
            >
              {/* Quote Icon */}
              <div className="w-12 h-12 rounded-full bg-gold-500/10 flex items-center justify-center mb-6">
                <Zap className="w-6 h-6 text-gold-500" />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonials[current].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-gold-500 fill-gold-500" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-xl md:text-2xl text-gray-300 font-display italic mb-8 leading-relaxed">
                &ldquo;{testimonials[current].content}&rdquo;
              </p>

              {/* Author */}
              <div>
                <p className="text-white font-semibold text-lg">{testimonials[current].name}</p>
                <p className="text-gold-500 text-sm">{testimonials[current].role}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex justify-center items-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-12 h-12 rounded-full glass flex items-center justify-center hover:glass-gold transition-all"
            >
              <ChevronLeft className="w-5 h-5 text-gold-500" />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrent(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === current ? 'bg-gold-500 w-8' : 'bg-gray-600 hover:bg-gray-500'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-12 h-12 rounded-full glass flex items-center justify-center hover:glass-gold transition-all"
            >
              <ChevronRight className="w-5 h-5 text-gold-500" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// Contact Section
function ContactSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const contacts = [
    {
      icon: Phone,
      label: 'WhatsApp',
      value: 'Available on WhatsApp',
      href: 'https://wa.me/201234567890',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'Connect on LinkedIn',
      href: 'https://linkedin.com/in/muhammadreda',
    },
    {
      icon: Instagram,
      label: 'Instagram',
      value: '@muhammadreda',
      href: 'https://instagram.com/muhammadreda',
    },
    {
      icon: Mail,
      label: 'Email',
      value: 'hello@muhammadreda.com',
      href: 'mailto:hello@muhammadreda.com',
    },
  ];

  return (
    <section id="contact" className="py-24 md:py-32 relative">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl" />
      </div>

      <div ref={ref} className="max-w-5xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full glass-gold text-gold-500 text-sm font-medium mb-6">
            Get in Touch
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
            <span className="text-white">Let&apos;s </span>
            <span className="text-gold-500">Connect</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Ready to elevate your brand? I&apos;d love to hear about your project and discuss how we can achieve your marketing goals together.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {contacts.map((contact, index) => (
            <motion.a
              key={contact.label}
              href={contact.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="glass p-6 rounded-2xl text-center hover:glass-gold transition-all duration-300 group"
            >
              <div className="w-14 h-14 mx-auto rounded-xl bg-gold-500/10 flex items-center justify-center mb-4 group-hover:bg-gold-500/20 transition-colors">
                <contact.icon className="w-7 h-7 text-gold-500" />
              </div>
              <p className="text-gold-500 text-sm font-medium mb-1">{contact.label}</p>
              <p className="text-gray-300 text-sm">{contact.value}</p>
            </motion.a>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="mt-16 text-center"
        >
          <motion.a
            href="mailto:hello@muhammadreda.com"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-3 px-8 py-4 bg-gold-500 text-black font-semibold rounded-full hover:bg-gold-400 transition-all group"
          >
            <Mail className="w-5 h-5" />
            Send Me a Message
            <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}

// Footer
function Footer() {
  return (
    <footer className="py-12 border-t border-gray-800/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4">
            <span className="font-display text-2xl font-semibold text-gold-500">MR</span>
            <span className="text-gray-500">|</span>
            <span className="text-gray-400 text-sm">Muhammad Reda</span>
          </div>

          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            <a
              href="https://linkedin.com/in/muhammadreda"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full glass flex items-center justify-center hover:glass-gold transition-all"
            >
              <Linkedin className="w-5 h-5 text-gold-500" />
            </a>
            <a
              href="https://instagram.com/muhammadreda"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full glass flex items-center justify-center hover:glass-gold transition-all"
            >
              <Instagram className="w-5 h-5 text-gold-500" />
            </a>
            <a
              href="mailto:hello@muhammadreda.com"
              className="w-10 h-10 rounded-full glass flex items-center justify-center hover:glass-gold transition-all"
            >
              <Mail className="w-5 h-5 text-gold-500" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// Main Page Component
export default function Home() {
  return (
    <main className="bg-black min-h-screen overflow-x-hidden">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <CaseStudiesSection />
      <SkillsSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
