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
                  src="/About1.png"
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
            Marketing Specialist - Marketer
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
          <p className="text-gold-500 text-sm md:text-base tracking-[0.3em] uppercase mb-4 font-medium">
           Digital Marketing • Content Strategy • Social Media
          </p>

          <p className="text-gray-400 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
           I help brands grow through content strategy, social media management,
           performance marketing, creative campaigns, and data-driven decisions
           that turn attention into real business results.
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
    { value: 11, suffix: '+', label: 'Major Brands Managed', icon: Award },
    { value: 3000, suffix: '+', label: 'Content Pieces Produced', icon: FileText },
    { value: 60, suffix: '+', label: 'Marketing Campaigns', icon: Target },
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
                    src="/about1.png"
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
                    <p className="text-2xl font-display font-bold text-white">11+</p>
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
                    <p className="text-2xl font-display font-bold text-white">3000+</p>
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
              I'm Muhammad Reda, a Marketing Specialist with hands-on experience in 
              <span className="text-gold-400"> content strategy</span>,
              <span className="text-gold-400"> social media management</span>,
              <span className="text-gold-400"> campaign planning</span>,
              <span className="text-gold-400"> market analysis</span>, and
              <span className="text-gold-400"> brand growth</span>.
              I've worked with brands across automotive, restaurants, cafes, and lifestyle sectors, helping them build stronger digital presence, attract customers, and achieve measurable results through creative and data-driven marketing.
            </p>

            <p className="text-gray-500 leading-relaxed mb-8">
             My focus is creating marketing systems that combine strong content, audience engagement, and performance analysis to turn business goals into sustainable growth.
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
  const [selectedProject, setSelectedProject] = useState<any | null>(null);
  
  const projects = [
    {
      title: 'El Koptan Cars',
      category: 'Marketing Strategy',
      tags: ['Content Planning', 'Brand Growth', 'Social Media Management'],
      challenge: 'The brand needed a stronger digital presence and a more consistent content system to attract car buyers and build trust online.',
      solution: 'Created a content-driven marketing approach focused on car showcases, offers, reels, captions, and audience engagement.',
      results: 'Improved brand visibility, stronger social media presence, and better customer interest through consistent automotive content & 300% increase in qualified leads and established market position.',
      image: '/landscapeelkoptan.png',
      gallery: [

      ],
    },
    {
      title: 'Soul Cafe & Restaurant',
      category: 'Luxury Brand Positioning',
      tags: ['Content Creation', 'Audience Engagement'],
      challenge: 'Soul needed to build a premium digital presence that reflects the place’s elegant atmosphere, attracts the right audience, and makes the brand feel memorable from the first impression.',
      solution: 'Developed a refined content direction focused on visual storytelling, lifestyle-driven posts, engaging captions, reels ideas, and consistent brand communication that highlights the cafe experience, ambience, and customer feeling.',
      results: 'Strengthened Soul’s online identity, improved audience engagement, and positioned the brand as a premium cafe destination with a more polished and recognizable social media presence, Built strong social following and established as premium destination.',
      image: '/soullogo.jpg',
      gallery: [

      ],
    },
    {
      title: 'AGC Auto',
      category: 'Social Media Revamp',
      tags: ['Creative Direction', 'Social Growth', 'Automotive Marketing'],
      challenge: 'AGC Auto needed a complete transformation across its social media presence to better reflect the scale of the showroom, showcase different car categories professionally, and create a stronger digital image that builds trust with potential buyers.',
      solution: 'Launched targeted social campaigns with compelling visuals and community engagement, Rebuilt the content direction from the ground up through a more organized visual style, stronger car presentation, improved captions, reels ideas, offer-focused content, and a consistent social media structure designed for the automotive market.',
      results: 'Delivered a stronger and more professional social media presence, improved the way the showroom presents its cars online, and helped AGC Auto communicate with its audience in a clearer, more attractive, and more credible way, 250% increase in social engagement and significant foot traffic growth.',
      image: '/landscapeagc.png',
      gallery: [

      ],
    },
    {
      title: 'Dekka Cafe & Restaurant',
      category: 'Restaurant Marketing',
      tags: ['Content Creation', 'Social Media Growth'],
      challenge: 'Dekka needed a stronger and more consistent social media presence that reflects the restaurant’s atmosphere, highlights its food and hospitality experience, and attracts more attention from the right audience.',
      solution: 'Created a content direction focused on appetizing visuals, engaging captions, reels ideas, lifestyle-driven posts, and consistent brand communication that presents Dekka as a welcoming cafe and restaurant destination.',
      results: 'Improved the brand’s online presentation, strengthened audience engagement, and helped Dekka appear more professional, active, and memorable across social media.',
      image: '/landscapedekka.png',
      gallery: [

      ],
    },
    {
      title: 'EL Ghandour Auto',
      category: 'Organic TikTok Growth',
      tags: ['Viral Content', 'Automotive Marketing'],
      challenge: 'El Ghandour Auto needed a stronger TikTok presence and a content direction capable of breaking through the crowded automotive market without relying on paid promotion.',
      solution: 'Created and published a highly engaging automotive video designed for organic reach, using a strong hook, clear car presentation, fast-paced editing direction, and platform-native content style tailored for TikTok’s audience behavior.',
      results: 'Achieved 1.5M organic views in under 24 hours and grew the TikTok account from 420 to 12,500 followers nearly 30x growth with zero paid promotion.',
      image: '/landscapeghandour.png',
      gallery: [

      ],
    },
    {
      title: 'RIO Cafe & Restaurant',
      category: 'Food Content Strategy',
      tags: ['Menu Storytelling', 'Campaign Content'],
      challenge: 'RIO had good visual potential, but the content needed a clearer direction to make the menu items feel more desirable, communicate offers better, and turn ordinary food posts into content that makes people stop, crave, and take action.',
      solution: 'Built a food-focused content approach using appetite-driven visuals, stronger captions, offer-led posts, reels concepts, and content angles that highlight signature dishes, desserts, drinks, and the overall dining mood in a more persuasive way.',
      results: 'Helped RIO present its food and offers with a stronger commercial impact, making the brand’s content more eye-catching, more clickable, and better suited to drive customer interest through social media.',
      image: '/landscaperio.png',
      gallery: [

      ],
    },
    {
      title: 'Mai ElKady Actress',
      category: 'Actress Social Media Strategy',
      tags: ['Scene Virality', 'Entertainment Marketing'],
      challenge: 'Mai ElKady needed a stronger digital strategy that presents her acting work professionally, keeps her accounts active, and turns key scenes from her TV appearances into content that can travel across social platforms, especially TikTok.',
      solution: 'Built a content direction around her appearances in “Seed El Aqarib” and “Raheel”, focusing on selecting the strongest scenes, repackaging them into platform-friendly reels, improving posting timing, and creating a more professional structure for her social media presence beyond random personal updates.',
      results: 'Helped push selected scenes into TikTok trend conversations, improved the activity and consistency of her accounts, and positioned her social media as a professional extension of her acting career rather than just regular social profiles.',
      image: '/landscapemaielkady.png',
      gallery: [

      ],
    },
    {
      title: 'Kiera Elsabah Actress',
      category: 'Talent Social Media Management',
      tags: ['Content Calendar', 'Personal Brand Growth'],
      challenge: 'Kiera Elsabah needed a complete social media management system that balances acting scenes, advertising campaigns, and personal content without making the accounts feel random or disconnected from her public image as an actress.',
      solution: 'Managed her content direction across social media by planning when to publish reels from acting scenes, when to highlight commercial campaigns, and when to share personal content, creating a more strategic posting rhythm that keeps the audience engaged while protecting the professional image of the talent.',
      results: 'Improved the overall structure and consistency of her social media presence, increased account activity and insights, and helped her build a stronger digital image that connects acting work, brand collaborations, and personality in a more professional way.',
      image: '/kiera.jpg',
      gallery: [

      ],
    },
    {
      title: 'Tina Nasr Anchor',
      category: 'TV Personality & Program Marketing',
      tags: ['Program Promotion', 'X Trend Campaign'],
      challenge: 'Tina Nasr needed a stronger digital presence that reflects her position as a TV anchor and presenter on Heya TV, while also giving her Ramadan prank show more visibility and conversation across social media during highly competitive Ramadan seasons.',
      solution: 'Built a content strategy around her TV presence and Ramadan prank show seasons in 2024 and 2025, focusing on selecting the strongest moments, repackaging them into engaging social content, improving posting timing, and creating trend-driven communication designed to push the program into online conversations.',
      results: 'Helped turn the Ramadan prank show into a trending topic on X, formerly Twitter, strengthened Tina Nasr’s social media presence, and improved her account insights by nearly 5x through more strategic, consistent, and platform-focused content.',
      image: '/landscapetinanasr.png',
      gallery: [

      ],
    },
    {
      title: 'Mostafa Fayed - El Koptan’s Founder',
      category: 'Founder Branding & Campaign Concept',
      tags: ['Personal Branding', 'Ramadan Campaign'],
      challenge: 'Mostafa Fayed, owner of El Koptan Cars, needed a stronger personal presence that supports the showroom’s credibility and turns the founder into a trusted automotive figure, while also creating a campaign idea capable of standing out during Ramadan’s highly competitive content season.',
      solution: 'Developed a founder-led content direction built around trust, automotive knowledge, and direct communication with buyers. I also created the concept of “Ehlam Ma’a El Koptan” Season 1, a Ramadan campaign designed to connect the brand with people emotionally while keeping El Koptan Cars visible throughout the month.',
      results: 'Strengthened Mostafa Fayed’s personal brand as the face behind El Koptan Cars and helped turn “Ehlam Ma’a El Koptan” Season 1 into a trending Ramadan 2025 campaign, keeping the campaign highly visible and talked about throughout the season.',
      image: '/mostafafayedlogo.jpg',
      gallery: [

      ],
    },
    {
      title: 'Warda Cafe & Restaurant',
      category: 'Brand Identity & Social Growth',
      tags: ['Visual Identity', 'Live Event Marketing'],
      challenge: 'Warda had no clear visual identity and the social media presence lacked consistency, while the account also needed to recover from low-quality follower growth that affected real engagement and page insights.',
      solution: 'Built a new visual direction for the brand through consistent designs, stronger content formats, event-focused communication, and live coverage for performances and gatherings, while improving the quality of the audience by moving away from inactive and fake followers.',
      results: 'Created a stronger and more recognizable brand identity, increased the account from 19K to 21K real followers, and improved social media insights by nearly 10x through organic content, live event coverage, and healthier audience growth.',
      image: '/landscapewardacafe.png',
      gallery: [

      ],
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
              onClick={() => setSelectedProject(project)}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.15 }}
              className="group relative cursor-pointer"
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
         <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 40 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 40 }}
                transition={{ duration: 0.3 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto glass rounded-3xl p-6 md:p-8"
              >
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-5 right-5 w-10 h-10 rounded-full bg-gold-500/10 flex items-center justify-center hover:bg-gold-500/20 transition-all"
                >
                  <X className="w-5 h-5 text-gold-500" />
                </button>

                <div className="mb-8">
                  <p className="text-gold-500 text-sm font-medium mb-2">
                    {selectedProject.category}
                  </p>

                  <h3 className="text-3xl md:text-5xl font-display font-bold text-white mb-4">
                    {selectedProject.title}
                  </h3>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {selectedProject.tags.map((tag: string) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full text-xs font-medium bg-gold-500/10 text-gold-500"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="p-4 rounded-2xl bg-black/40 border border-gold-500/10">
                      <p className="text-gold-500 text-sm font-medium mb-2">Challenge</p>
                      <p className="text-gray-400 text-sm leading-relaxed">
                        {selectedProject.challenge}
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-black/40 border border-gold-500/10">
                      <p className="text-gold-500 text-sm font-medium mb-2">Solution</p>
                      <p className="text-gray-400 text-sm leading-relaxed">
                        {selectedProject.solution}
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-black/40 border border-gold-500/10">
                      <p className="text-gold-500 text-sm font-medium mb-2">Results</p>
                      <p className="text-white text-sm leading-relaxed font-medium">
                        {selectedProject.results}
                      </p>
                    </div>
                  </div>
                </div>

                {selectedProject.gallery && selectedProject.gallery.length > 0 && (
                  <div>
                    <h4 className="text-2xl font-display font-bold text-white mb-6">
                      Campaigns & Insights
                    </h4>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {selectedProject.gallery.map((image: string, index: number) => (
                        <motion.div
                          key={image}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.08 }}
                          className="rounded-2xl overflow-hidden border border-gold-500/10 bg-black/40"
                        >
                          <img
                            src={image}
                            alt={`${selectedProject.title} campaign ${index + 1}`}
                            className="w-full h-64 object-cover hover:scale-105 transition-transform duration-500"
                          />
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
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
   { name: 'Social Media Management', icon: Share2 },
   { name: 'Content Creation', icon: FileText },
   { name: 'Creative Direction', icon: Palette },
   { name: 'Campaign Planning', icon: Megaphone },
   { name: 'TikTok Growth', icon: TrendingUp },
   { name: 'Personal Branding', icon: Users },
   { name: 'Entertainment Marketing', icon: Star },
   { name: 'Automotive Marketing', icon: BarChart3 },
   { name: 'Copywriting', icon: PenTool },
   { name: 'Marketing Analytics', icon: BarChart2 },
   { name: 'Reels Strategy', icon: Video },
   { name: 'Canva', icon: Monitor },
   { name: 'Photoshop', icon: Camera },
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
            <span className="text-white">Marketing Skills & </span>
            <span className="text-gold-500">Tools</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A practical mix of strategy, content, analytics, and creative tools used to build brands, launch campaigns, and grow social media performance.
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
   name: 'El Koptan Cars',
   role: 'Automotive Showroom',
   content: 'Muhammad helped us present the showroom in a much stronger way online. The content became clearer, more consistent, and closer to how we wanted customers to see El Koptan Cars.',
   rating: 5,
},
{
   name: 'Mostafa Fayed',
   role: 'Owner, El Koptan Cars',
   content: 'The personal branding work made a real difference. “Ehlam Ma’a El Koptan” Season 1 was a strong Ramadan 2025 idea and kept the brand visible throughout the month.',
   rating: 5,
},
{
   name: 'El Ghandour Auto',
   role: 'Automotive Showroom',
   content: 'One organic TikTok video reached 1.5M views in less than 24 hours, and the account grew from 420 to 12,500 followers without paid ads. That result changed the page completely.',
   rating: 5,
},
{
   name: 'AGC Auto',
   role: 'Automotive Showroom',
   content: 'AGC needed a full social media reset. The content became more organized, the cars were presented better, and the page started to look like a serious automotive brand.',
   rating: 5,
},
{
   name: 'Soul Cafe & Restaurant',
   role: 'Premium Cafe Brand',
   content: 'Soul’s content started to reflect the real feeling of the place. The visuals, captions, and direction made the brand look more premium and more recognizable.',
   rating: 5,
},
{
   name: 'Dekka Cafe & Restaurant',
   role: 'Cafe & Restaurant',
   content: 'Dekka’s page became cleaner, more active, and easier to recognize. The food, atmosphere, and restaurant experience were presented in a much more professional way.',
   rating: 5,
},
{
   name: 'RIO Cafe & Restaurant',
   role: 'Cafe & Restaurant',
   content: 'The food content became more commercial and attractive. Offers, desserts, drinks, and menu items started to appear in a way that made people actually stop and engage.',
   rating: 5,
},
{
   name: 'Warda Cafe & Restaurant',
   role: 'Cafe & Restaurant',
   content: 'Warda had no clear identity, and the page needed real rebuilding. The new visuals, live coverage, and cleaner audience growth pushed the insights up nearly 10x.',
   rating: 5,
},
{
   name: 'Mai ElKady',
   role: 'Actress',
   content: 'My scenes from “Seed El Aqarib” and “Raheel” were handled in a smarter way for social media. The content became more active, more organized, and stronger on TikTok.',
   rating: 5,
},
{
   name: 'Kiera Elsabah',
   role: 'Actress',
   content: 'My social media became much more balanced. Acting scenes, campaign reels, and personal content were posted with better timing and a clearer professional direction.',
   rating: 5,
},
{
   name: 'Tina Nasr',
   role: 'TV Anchor & Presenter',
   content: 'The Ramadan prank show gained stronger visibility and became part of the conversation on X. My content strategy became more organized, and the insights grew nearly 5x.',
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
      value: 'Start a conversation',
      href: 'https://wa.me/201124724749',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'Professional profile',
      href: 'https://linkedin.com/in/muhammad-mahmoud-hrbp-hrm',
    },
    {
      icon: Instagram,
      label: 'Instagram',
      value: '@muhammadreda',
      href: 'https://instagram.com/m.cesare1',
    },
    {
      icon: Mail,
      label: 'Email',
      value: 'Send an inquiry',
      href: 'mailto:muhammadreda007@gmail.com',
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
            GET IN TOUCH
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
            <span className="text-white">Let&apos;s </span>
            <span className="text-gold-500">Connect</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Let’s build your next strong campaign. Whether you need a full social media strategy, content direction, campaign ideas, or a complete digital presence, I’m ready to help your brand look stronger and grow smarter.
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
            href="mailto:muhammadreda007@gmail.com"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-3 px-8 py-4 bg-gold-500 text-black font-semibold rounded-full hover:bg-gold-400 transition-all group"
          >
            <Mail className="w-5 h-5" />
            Let’s Work Together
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
              href="https://linkedin.com/in/muhammad-mahmoud-hrbp-hrm"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full glass flex items-center justify-center hover:glass-gold transition-all"
            >
              <Linkedin className="w-5 h-5 text-gold-500" />
            </a>
            <a
              href="https://instagram.com/m.cesare1"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full glass flex items-center justify-center hover:glass-gold transition-all"
            >
              <Instagram className="w-5 h-5 text-gold-500" />
            </a>
            <a
              href="mailto:muhammadreda007@gmail.com"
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
