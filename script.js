/**
 * FlowForge AI — Onboarding Chat Engine & Dynamic Workspace Compiler
 */

// --- STATE MANAGEMENT ---
let currentStep = 0;
let activeTheme = 'saas'; // saas, ecommerce, mobile, general
let userIdea = '';
let voiceRecording = false;
let activePreviewSections = {
    pricing: false,
    about: false
};

// Mock database of project strategy profiles
const projectStrategies = {
    saas: {
        name: "DevSentinel AI",
        mission: "Provide real-time agentic code security reviews on every git push.",
        persona: "DevOps leads & Security teams looking to prevent secret leaks and code vulnerabilities.",
        usp: "Static code analysis combined with contextual AI agents that auto-write pull request fixes.",
        monetization: "Usage-based SaaS: Free for solo developers; $19/user/month for teams; Enterprise tier on demand.",
        growth: "Viral PR badge: 'Protected by DevSentinel'. Auto-invitation loops when developers share reviews.",
        tone: "Tech-forward, secure, authoritative, minimal.",
        colors: {
            primary: "250 84% 64%", // Violet/Indigo
            secondary: "190 90% 50%", // Cyan
            dark: "222 47% 11%", // Deep Navy
            light: "210 40% 98%"  // Off-white
        },
        fonts: {
            heading: "Outfit, sans-serif",
            body: "Inter, sans-serif"
        },
        sitemap: [
            { title: "Home Landing", type: "Page" },
            { title: "SaaS Dashboard", type: "App Interface" },
            { title: "Integrations (GitHub/GitLab)", type: "Settings" },
            { title: "Pricing & Plans", type: "Checkout" },
            { title: "API Docs", type: "Reference" }
        ],
        mockSite: {
            badge: "Secure Pipeline",
            title: "Automate code reviews with local AI Agents.",
            desc: "DevSentinel runs secure, context-aware AI checks on every git commit. Stop vulnerabilities before they reach production.",
            cta1: "Install GitHub App",
            cta2: "View Docs",
            features: [
                { icon: "fa-shield-halved", title: "Secret Scanner", desc: "Instantly flags API keys, credentials, and tokens in code commits." },
                { icon: "fa-brain", title: "Contextual Refactoring", desc: "Suggests drop-in replacement code that fixes flaws and optimizes performance." },
                { icon: "fa-gauge-high", title: "Zero Pipeline Lag", desc: "Runs in micro-seconds via serverless Edge runtimes." }
            ]
        },
        code: {
            page: `import React from 'react';
import { motion } from 'framer-motion';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0b0f19] text-[#f8fafc] font-sans antialiased">
      {/* Dynamic Nav */}
      <nav className="flex justify-between items-center p-6 border-b border-white/5 bg-[#0b0f19]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-2 font-bold text-lg text-[#9061f9]">
          <span>⚡ DevSentinel AI</span>
        </div>
        <div className="hidden md:flex gap-6 text-sm opacity-80">
          <a href="#features" className="hover:text-[#9061f9] transition">Features</a>
          <a href="#docs" className="hover:text-[#9061f9] transition">Docs</a>
          <a href="#pricing" className="hover:text-[#9061f9] transition">Pricing</a>
        </div>
        <button className="bg-[#9061f9] hover:bg-[#a78bfa] text-slate-900 text-xs font-semibold px-4 py-2 rounded-md transition">
          Install GitHub App
        </button>
      </nav>

      {/* Hero Section */}
      <section className="px-6 py-20 text-center max-w-4xl mx-auto flex flex-col items-center gap-6">
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="px-3 py-1 bg-white/5 border border-white/10 text-[#06b6d4] text-[10px] font-bold rounded-full uppercase tracking-wider"
        >
          🔐 Secure Pipeline
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-slate-50 to-[#06b6d4] bg-clip-text text-transparent"
        >
          Automate code reviews with local AI Agents.
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-slate-400 text-sm md:text-base max-w-xl leading-relaxed"
        >
          DevSentinel runs secure, context-aware AI checks on every git commit. Stop vulnerabilities before they reach production.
        </motion.p>
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="flex gap-4 mt-4"
        >
          <button className="bg-[#9061f9] hover:bg-[#a78bfa] text-slate-900 font-semibold px-6 py-3 rounded-md transition shadow-lg shadow-violet-500/20">
            Install GitHub App
          </button>
          <button className="border border-white/15 hover:bg-white/5 text-slate-200 px-6 py-3 rounded-md transition">
            View Docs
          </button>
        </motion.div>
      </section>

      {/* Features Section */}
      <section id="features" className="px-6 py-12 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white/[0.02] border border-white/5 p-6 rounded-xl hover:border-white/10 transition">
            <div className="text-xl text-[#06b6d4] mb-3">🛡️</div>
            <h3 className="font-semibold text-lg mb-2">Secret Scanner</h3>
            <p className="text-slate-400 text-xs leading-relaxed">Instantly flags API keys, credentials, and tokens in code commits.</p>
          </div>
          <div className="bg-white/[0.02] border border-white/5 p-6 rounded-xl hover:border-white/10 transition">
            <div className="text-xl text-[#06b6d4] mb-3">🧠</div>
            <h3 className="font-semibold text-lg mb-2">Contextual Refactoring</h3>
            <p className="text-slate-400 text-xs leading-relaxed">Suggests drop-in replacement code that fixes flaws and optimizes performance.</p>
          </div>
          <div className="bg-white/[0.02] border border-white/5 p-6 rounded-xl hover:border-white/10 transition">
            <div className="text-xl text-[#06b6d4] mb-3">⚡</div>
            <h3 className="font-semibold text-lg mb-2">Zero Pipeline Lag</h3>
            <p className="text-slate-400 text-xs leading-relaxed">Runs in micro-seconds via serverless Edge runtimes.</p>
          </div>
        </div>
      </section>
    </div>
  );
}`,
            tailwind: `module.exports = {
  theme: {
    extend: {
      colors: {
        primary: 'hsl(250, 84%, 64%)',
        secondary: 'hsl(190, 90%, 50%)',
        dark: 'hsl(222, 47%, 11%)',
        light: 'hsl(210, 40%, 98%)',
      },
    },
  },
}`,
            css: `@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  background-color: hsl(222, 47%, 11%);
  color: hsl(210, 40%, 98%);
  font-family: 'Inter', sans-serif;
}`
        }
    },
    ecommerce: {
        name: "EcoThread Studio",
        mission: "Design activewear built exclusively from 100% biodegradable ocean plastics.",
        persona: "Environmentally conscious fitness enthusiasts seeking zero-guilt performance clothing.",
        usp: "Ultra-breathable fabrics that decompose safely in soil within 180 days instead of landfill decades.",
        monetization: "Direct-to-consumer e-commerce. Premium pricing ($65-$120) with recycled trade-in discount models.",
        growth: "Green-Referral: Share an eco-audit of your purchase to give friends 20% off. Tree planted for every share.",
        tone: "Organic, premium, clean, hopeful, restorative.",
        colors: {
            primary: "150 60% 45%", // Mint Green
            secondary: "38 45% 75%", // Sand / Warm Khaki
            dark: "165 40% 8%",   // Deep Obsidian Forest
            light: "150 30% 97%"   // Linen soft green-white
        },
        fonts: {
            heading: "Outfit, sans-serif",
            body: "Inter, sans-serif"
        },
        sitemap: [
            { title: "Home Page", type: "Page" },
            { title: "Biodegradable Catalog", type: "Shop Index" },
            { title: "Our Lifecycle Ethics", type: "Visual Story" },
            { title: "Dumping Audits", type: "Interactive Calculator" },
            { title: "Circular Cart", type: "Cart/Checkout" }
        ],
        mockSite: {
            badge: "100% Circular",
            title: "Performance activewear born from ocean plastic.",
            desc: "Crafted for intense workouts, engineered to leave no trace. High-performance shirts, tights, and shorts that biodegrade back to the soil.",
            cta1: "Shop Collection",
            cta2: "Our Story",
            features: [
                { icon: "fa-leaf", title: "Soil Safe", desc: "Fully breaks down into neutral organic matter within six months of composting." },
                { icon: "fa-wind", title: "Carbon Negative", desc: "Offsetting 150% of supply chain emissions through direct seaweed planting." },
                { icon: "fa-droplet", title: "Ocean Restored", desc: "Every garment purchase pulls 5 lbs of floating ghost-nets from marine sanctuaries." }
            ]
        },
        code: {
            page: `import React from 'react';
import { motion } from 'framer-motion';

export default function EcoLanding() {
  return (
    <div className="min-h-screen bg-[#07130f] text-[#f0f6f3] font-sans antialiased">
      {/* Nav */}
      <nav className="flex justify-between items-center p-6 border-b border-white/5 bg-[#07130f]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-2 font-bold text-lg text-[#2bb673]">
          <span>🌿 EcoThread</span>
        </div>
        <div className="hidden md:flex gap-6 text-sm opacity-80">
          <a href="#shop" className="hover:text-[#2bb673] transition">Shop</a>
          <a href="#impact" className="hover:text-[#2bb673] transition">Our Impact</a>
          <a href="#ethics" className="hover:text-[#2bb673] transition">Lifecycle Ethics</a>
        </div>
        <button className="bg-[#2bb673] hover:bg-[#34d399] text-emerald-950 text-xs font-semibold px-4 py-2 rounded-md transition">
          Shop Collection
        </button>
      </nav>

      {/* Hero */}
      <section className="px-6 py-20 text-center max-w-4xl mx-auto flex flex-col items-center gap-6">
        <span className="px-3 py-1 bg-white/5 border border-white/10 text-[#d4c6a6] text-[10px] font-bold rounded-full uppercase tracking-wider">
          ♻️ 100% Circular
        </span>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-emerald-50 to-[#d4c6a6] bg-clip-text text-transparent">
          Performance activewear born from ocean plastic.
        </h1>
        <p className="text-emerald-200/60 text-sm md:text-base max-w-xl leading-relaxed">
          Crafted for intense workouts, engineered to leave no trace. High-performance shirts, tights, and shorts that biodegrade back to the soil.
        </p>
        <div className="flex gap-4 mt-4">
          <button className="bg-[#2bb673] hover:bg-[#34d399] text-emerald-950 font-semibold px-6 py-3 rounded-md transition shadow-lg">
            Shop Collection
          </button>
          <button className="border border-white/15 hover:bg-white/5 text-emerald-100 px-6 py-3 rounded-md transition">
            Our Story
          </button>
        </div>
      </section>

      {/* Grid */}
      <section className="px-6 py-12 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white/[0.01] border border-white/5 p-6 rounded-xl">
            <div className="text-xl text-[#d4c6a6] mb-3">🌱</div>
            <h3 className="font-semibold text-lg mb-2">Soil Safe</h3>
            <p className="text-emerald-100/60 text-xs leading-relaxed">Fully breaks down into neutral organic matter within six months of composting.</p>
          </div>
          <div className="bg-white/[0.01] border border-white/5 p-6 rounded-xl">
            <div className="text-xl text-[#d4c6a6] mb-3">💨</div>
            <h3 className="font-semibold text-lg mb-2">Carbon Negative</h3>
            <p className="text-emerald-100/60 text-xs leading-relaxed">Offsetting 150% of supply chain emissions through direct seaweed planting.</p>
          </div>
          <div className="bg-white/[0.01] border border-white/5 p-6 rounded-xl">
            <div className="text-xl text-[#d4c6a6] mb-3">🌊</div>
            <h3 className="font-semibold text-lg mb-2">Ocean Restored</h3>
            <p className="text-emerald-100/60 text-xs leading-relaxed">Every garment purchase pulls 5 lbs of floating ghost-nets from marine sanctuaries.</p>
          </div>
        </div>
      </section>
    </div>
  );
}`,
            tailwind: `module.exports = {
  theme: {
    extend: {
      colors: {
        primary: 'hsl(150, 60%, 45%)',
        secondary: 'hsl(38, 45%, 75%)',
        dark: 'hsl(165, 40%, 8%)',
        light: 'hsl(150, 30%, 97%)',
      },
    },
  },
}`,
            css: `body {
  background-color: hsl(165, 40%, 8%);
  color: hsl(150, 30%, 97%);
  font-family: 'Inter', sans-serif;
}`
        }
    },
    mobile: {
        name: "Aura Coach",
        mission: "Build focus stamina with micro-audio logs backed by neuroscience coaching.",
        persona: "Anxious professionals and students suffering from chronic attention drift.",
        usp: "Bite-sized, 3-minute psychological anchors recorded by clinical therapists that align attention in seconds.",
        monetization: "Subscription-based: 7-day free trial; $9.99/month premium; custom corporate bundles.",
        growth: "Focus Streak Badges: Share streak maps to unlock hidden audio tracks for your network.",
        tone: "Calm, supportive, therapeutic, soft, mindful.",
        colors: {
            primary: "25 90% 55%",  // Amber / Warm Orange
            secondary: "220 80% 65%", // Soft Sky Blue
            dark: "222 30% 8%",    // Deep Charcoal/Space
            light: "30 20% 98%"     // Clean Warm Linen
        },
        fonts: {
            heading: "Outfit, sans-serif",
            body: "Inter, sans-serif"
        },
        sitemap: [
            { title: "Home Page", type: "Page" },
            { title: "Audio Sessions Catalogue", type: "Index" },
            { title: "Neuroscience Behind Aura", type: "Education" },
            { title: "Therapists Network", type: "Directory" },
            { title: "Subscribe Checkout", type: "Checkout" }
        ],
        mockSite: {
            badge: "Neuro-Mindfulness",
            title: "Build focus stamina in 3-minute audio logs.",
            desc: "Scientific, therapist-designed audio guides created to anchor your attention, break anxiety loops, and unlock quiet focus when your mind starts drifting.",
            cta1: "Download for iOS",
            cta2: "Try Free Session",
            features: [
                { icon: "fa-brain", title: "Attention Anchors", desc: "Scientific auditory pulses that trigger biological focus states under 120 seconds." },
                { icon: "fa-user-doctor", title: "Therapist-Crafted", desc: "Every session is engineered and written by clinical cognitive behavioral psychologists." },
                { icon: "fa-bolt", title: "Offline Integration", desc: "Fully integrated widget player that runs offline without distracting network triggers." }
            ]
        },
        code: {
            page: `import React from 'react';
import { motion } from 'framer-motion';

export default function AuraLanding() {
  return (
    <div className="min-h-screen bg-[#090b10] text-[#f7f8f9] font-sans antialiased">
      {/* Nav */}
      <nav className="flex justify-between items-center p-6 border-b border-white/5 bg-[#090b10]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-2 font-bold text-lg text-[#f97316]">
          <span>☀️ Aura Coach</span>
        </div>
        <div className="hidden md:flex gap-6 text-sm opacity-80">
          <a href="#how" className="hover:text-[#f97316] transition">How it works</a>
          <a href="#science" className="hover:text-[#f97316] transition">Science</a>
        </div>
        <button className="bg-[#f97316] hover:bg-[#fb923c] text-white text-xs font-semibold px-4 py-2 rounded-md transition">
          Download App
        </button>
      </nav>

      {/* Hero */}
      <section className="px-6 py-20 text-center max-w-4xl mx-auto flex flex-col items-center gap-6">
        <span className="px-3 py-1 bg-white/5 border border-white/10 text-[#f97316] text-[10px] font-bold rounded-full uppercase tracking-wider">
          🧠 Neuro-Mindfulness
        </span>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-slate-50 to-[#fb923c] bg-clip-text text-transparent">
          Build focus stamina in 3-minute audio logs.
        </h1>
        <p className="text-slate-400 text-sm md:text-base max-w-xl leading-relaxed">
          Scientific, therapist-designed audio guides created to anchor your attention, break anxiety loops, and unlock quiet focus when your mind starts drifting.
        </p>
        <div className="flex gap-4 mt-4">
          <button className="bg-[#f97316] hover:bg-[#fb923c] text-white font-semibold px-6 py-3 rounded-md transition">
            Download for iOS
          </button>
          <button className="border border-white/15 hover:bg-white/5 text-slate-200 px-6 py-3 rounded-md transition">
            Try Free Session
          </button>
        </div>
      </section>

      {/* Grid */}
      <section className="px-6 py-12 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white/[0.02] border border-white/5 p-6 rounded-xl">
            <div className="text-xl text-[#f97316] mb-3">🧠</div>
            <h3 className="font-semibold text-lg mb-2">Attention Anchors</h3>
            <p className="text-slate-400 text-xs leading-relaxed">Scientific auditory pulses that trigger biological focus states under 120 seconds.</p>
          </div>
          <div className="bg-white/[0.02] border border-white/5 p-6 rounded-xl">
            <div className="text-xl text-[#f97316] mb-3">🩺</div>
            <h3 className="font-semibold text-lg mb-2">Therapist-Crafted</h3>
            <p className="text-slate-400 text-xs leading-relaxed">Every session is engineered and written by clinical cognitive behavioral psychologists.</p>
          </div>
          <div className="bg-white/[0.02] border border-white/5 p-6 rounded-xl">
            <div className="text-xl text-[#f97316] mb-3">⚡</div>
            <h3 className="font-semibold text-lg mb-2">Offline Integration</h3>
            <p className="text-slate-400 text-xs leading-relaxed">Fully integrated widget player that runs offline without distracting network triggers.</p>
          </div>
        </div>
      </section>
    </div>
  );
}`,
            tailwind: `module.exports = {
  theme: {
    extend: {
      colors: {
        primary: 'hsl(25, 90%, 55%)',
        secondary: 'hsl(220, 80%, 65%)',
        dark: 'hsl(222, 30%, 8%)',
        light: 'hsl(30, 20%, 98%)',
      },
    },
  },
}`,
            css: `body {
  background-color: hsl(222, 30%, 8%);
  color: hsl(30, 20%, 98%);
  font-family: 'Inter', sans-serif;
}`
        }
    }
};

// Generic response script mapping if user writes custom ideas
const customResponses = [
    {
        userSay: 0, // First response from user
        aiMessage: `<h3>Interesting Concept. Let's dig deeper.</h3>
                    <p>I have mapped the core parameters into your <strong>Live Strategy Canvas</strong>. To build a premium user experience and solid business, we need to address a hidden challenge.</p>
                    <p>Who is your <strong>absolute initial customer persona</strong>, and why will they choose you instead of search engine giants or existing products? What makes your concept different?</p>`,
        log: "UX Researcher: Running comparative search loops. Primary competitors are saturated on generic landing pages. Strategist: Injecting brand USP placeholders..."
    },
    {
        userSay: 1, // Second response
        aiMessage: `<h3>I've updated your business positioning!</h3>
                    <p>Excellent. Focus on target users yields better conversions. I've designed a circular sitemap and selected an emotional color psychology profile.</p>
                    <p>For your brand colors, I paired a deep background with a primary accent. I suggest we position the monetization model as a <strong>tiered subscription</strong> to align with long-term retention. Shall we lock in this structure and compile the Next.js visual assets?</p>`,
        log: "UI Designer: Generating design tokens. Copywriter: Drafting responsive hero headers. SEO Expert: Compiling keyword indexing schemas..."
    },
    {
        userSay: 2, // Third response
        aiMessage: `<h3>Compilation Complete! 🎉</h3>
                    <p>Your interactive site mockup is live in the <strong>Preview Canvas</strong>. The agents have finalized your code bundle.</p>
                    <p>You can now test the responsive sizing frames, export your Next.js project folder, or copy figma design tokens. Feel free to refine the copy by chatting further!</p>`,
        log: "Accessibility Tester: Verifying HTML tags and screen reader semantics. Backend Compiler: Writing code artifacts..."
    }
];

// Preset chat walkthrough messages for suggestions
const presetChatFlows = {
    saas: [
        {
            user: "I want to build a SaaS platform for developers to automate code review with local AI agents.",
            ai: `<h3>Outstanding. An Agentic Developer Tool.</h3>
                 <p>I have registered your concept as <strong>DevSentinel AI</strong> and updated the strategy model in the canvas.</p>
                 <p>Developer tooling requires high authority and absolute security. <strong>Let's coach the USP</strong>: developers hate slow pipelines and uploading source code. Should our agent run fully local on the client, or run in secure edge sandbox pipelines? Who is our target developer lead?</p>`,
            log: "Strategist: Mapping security tooling value. UX: Identifying DevOps pain points (code exposure, slow PR audits)."
        },
        {
            user: "Secure sandbox pipelines, running in micro-seconds. The target is DevOps leads who need to enforce security before merging.",
            ai: `<h3>Positioning updated! Live Canvas syncing...</h3>
                 <p>A secure sandboxed edge environment is a huge sell. I've updated the <strong>Live USP</strong>, sitemaps, and brand direction.</p>
                 <p>For the branding system, I generated a <strong>tech-authority palette</strong> (Deep Navy background, Bright Violet primary, and Neon Cyan highlights) to emphasize velocity and security. Do you agree with a SaaS pricing model of $19/user/month for team scopes? And should we include a viral PR status badge to boost acquisition?</p>`,
            log: "UI Designer: Injecting Slate and Violet token weights. Copywriter: Drafting taglines 'Automate reviews with local AI agents'."
        },
        {
            user: "Yes, $19/user/month and the viral PR badge works perfectly. Let's build the preview.",
            ai: `<h3>Generating interactive workspace... ⚡</h3>
                 <p>The code is fully assembled! I am sending the rendered live page preview to your right panel. The accessibility score has been audited to 98%.</p>
                 <p>You can check out the responsive frames, view the TSX code files, and download the workspace project structure!</p>`,
            log: "QA Tester: Testing layout wrappers. Performance Optimizer: Compiling code bundles. Deployment Agent: Project ready for Vercel."
        }
    ],
    ecommerce: [
        {
            user: "A sustainable direct-to-consumer athletic wear brand with recyclable fibers.",
            ai: `<h3>E-Commerce: Sustainable Activewear</h3>
                 <p>Excellent. Registered as <strong>EcoThread Studio</strong>. The live Strategy Canvas is active.</p>
                 <p>To avoid greenwashing, we must challenge the conventional D2C loop. How will customers return old clothes? Should we implement a circular recycling trade-in credit model? Also, who is our exact target persona?</p>`,
            log: "Strategist: Cataloging activewear markets. UX: Profiling conscious runners and high-performance eco-athletes."
        },
        {
            user: "Yes, a circular recycling credit model. Customer sends back old clothes for 20% off. Target is eco-conscious gym-goers.",
            ai: `<h3>Frictionless circular commerce! Branding tokens updated...</h3>
                 <p>I have compiled a <strong>restorative natural brand system</strong>: deep forest green, organic sandy beige, and crisp mint highlighting.</p>
                 <p>This color psychology emphasizes sustainability, high-performance, and purity. I've designed the page hierarchy with a dynamic carbon lifecycle calculator. Shall we trigger the code compilation?</p>`,
            log: "UI Designer: Mapping emerald, forest, and linen tokens. Copywriter: Writing tagline 'Performance activewear born from ocean plastic'."
        },
        {
            user: "Yes, compile the website preview now.",
            ai: `<h3>Assembling storefront interface... 🌿</h3>
                 <p>Your interactive site preview is compiled and active! Our engineering team has checked it for semantic accessibility compliance.</p>
                 <p>Open the Export modal to copy your modular Next.js components or Tailwind parameters!</p>`,
            log: "SEO Expert: Writing meta indexes. Frontend Engineer: Generating Tailwind layout code. Complete."
        }
    ],
    mobile: [
        {
            user: "A premium mobile app delivering audio-first productivity coaching using mental model logs.",
            ai: `<h3>Productivity & Psychology. Aura Coach initialized.</h3>
                 <p>Mental models are highly popular. The Live Canvas has been updated.</p>
                 <p>To make this premium, we should coach the UX format. Users feel overwhelmed by long self-help sessions. Should we limit our audio logs to 3-minute neuroscience-backed anchors? Who is our buyer persona?</p>`,
            log: "Strategist: Synthesizing productivity apps. UX: Profiling overwhelmed knowledge workers with short attention spans."
        },
        {
            user: "3-minute audio logs are perfect. The buyer persona is anxious professionals suffering from chronic attention drift.",
            ai: `<h3>Therapeutic UX locked in! Brand parameters sync.</h3>
                 <p>Focusing on 3-minute therapeutic logs is a powerful differentiator. I updated the <strong>Live Canvas</strong>.</p>
                 <p>For styling, I designed a warm, calming system (Amber/Warm Orange primary, soft sky accents, dark charcoal backdrop) to prompt safety and mental clarity. Let's compile the mobile-focused landing preview. Ready?</p>`,
            log: "UI Designer: Generating Amber and Charcoal scale weights. Copywriter: Writing microcopy 'Build focus stamina in 3-minute audio'."
        },
        {
            user: "Ready, generate the site.",
            ai: `<h3>Compiling mobile preview... ☀️</h3>
                 <p>Done! The mobile app preview is loaded in the sandbox canvas. Code exports and Figma tokens are available in the top bar.</p>
                 <p>Use the responsive device frame controllers to view the responsive layouts.</p>`,
            log: "Software Architect: Drafting React Native + Next.js structures. QA Agent: Validating components. Done."
        }
    ]
};

// Custom logs generator to simulate real-time agent coordination
const randomAgentLogs = [
    "SEO Expert: Meta tag indexing optimized for target keyword searches.",
    "Accessibility Reviewer: Contrast ratios evaluated for AA compliance (Pass).",
    "UI Designer: Adjusting visual hierarchy margins and border-radius rules.",
    "Software Architect: Constructing clean TypeScript Interfaces for global state.",
    "Performance Agent: Bundled CSS footprint minimized to 4.2kb.",
    "UX Researcher: Directing secondary CTA links directly into checkout routing.",
    "Copywriter: Suggesting emotional trigger words in key landing header.",
    "QA Tester: Simulated viewport loading across 12 screen resolutions (All stable)."
];

// --- EVENT LISTENERS & INITIALIZATION ---
document.addEventListener("DOMContentLoaded", () => {
    // DOM Elements
    const chatForm = document.getElementById("chat-input-form");
    const chatInput = document.getElementById("chat-input-textarea");
    const chatHistory = document.getElementById("chat-history-container");
    const voiceToggle = document.getElementById("btn-voice-toggle");
    const voiceWave = document.getElementById("voice-wave");
    const agentLogsContainer = document.getElementById("agent-activity-logs");
    
    // Tab switching
    const tabBtns = document.querySelectorAll(".tab-btn");
    tabBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            tabBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            const targetTab = btn.getAttribute("data-tab");
            document.querySelectorAll(".tab-content").forEach(tc => tc.classList.remove("active"));
            document.getElementById(targetTab).classList.add("active");
        });
    });

    // Preview size triggers
    const sizeBtns = document.querySelectorAll(".preview-size-btn");
    const previewFrame = document.getElementById("preview-frame-wrapper");
    sizeBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            sizeBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            const width = btn.getAttribute("data-width");
            previewFrame.style.width = width;
        });
    });

    // Suggestion chip triggers
    const suggestionChips = document.querySelectorAll(".prompt-suggestion-btn");
    suggestionChips.forEach(chip => {
        chip.addEventListener("click", () => {
            const promptText = chip.getAttribute("data-prompt");
            chatInput.value = promptText;
            chatInput.focus();
        });
    });

    // Voice button trigger simulator
    voiceToggle.addEventListener("click", () => {
        if (!voiceRecording) {
            voiceRecording = true;
            voiceToggle.classList.add("recording");
            voiceWave.style.display = "flex";
            
            // Simulating speech to text after 3 seconds
            setTimeout(() => {
                let spokenText = "";
                if (currentStep === 0) {
                    spokenText = "I want to build a SaaS platform for developers to automate code review with local AI agents.";
                } else if (currentStep === 1) {
                    spokenText = "Secure sandbox pipelines, running in micro-seconds. The target is DevOps leads who need to enforce security before merging.";
                } else {
                    spokenText = "Yes, make it happen. Compile the preview.";
                }
                
                chatInput.value = spokenText;
                stopVoiceRecording();
            }, 3500);
        } else {
            stopVoiceRecording();
        }
    });

    function stopVoiceRecording() {
        voiceRecording = false;
        voiceToggle.classList.remove("recording");
        voiceWave.style.display = "none";
    }

    // Modal close hooks
    document.getElementById("btn-close-modal").addEventListener("click", () => {
        document.getElementById("export-code-modal").classList.remove("active");
    });
    document.getElementById("btn-close-figma-modal").addEventListener("click", () => {
        document.getElementById("figma-tokens-modal").classList.remove("active");
    });

    // Trigger Code Export Modal
    document.getElementById("btn-export-code").addEventListener("click", () => {
        updateExportModalCode();
        document.getElementById("export-code-modal").classList.add("active");
    });

    // Trigger Figma Export Modal
    document.getElementById("btn-figma-export").addEventListener("click", () => {
        updateFigmaModalTokens();
        document.getElementById("figma-tokens-modal").classList.add("active");
    });

    // Restart Discovery Session click listener
    const clearChatBtn = document.getElementById("btn-clear-chat");
    if (clearChatBtn) {
        clearChatBtn.addEventListener("click", () => {
            location.reload();
        });
    }

    // Editor tab switching inside Code Modal
    const editorTabs = document.querySelectorAll(".editor-tab");
    editorTabs.forEach(tab => {
        tab.addEventListener("click", () => {
            editorTabs.forEach(t => t.classList.remove("active"));
            tab.classList.add("active");
            updateExportModalCode();
        });
    });

    // Download active code file trigger
    document.getElementById("btn-download-project").addEventListener("click", () => {
        const codeText = document.getElementById("code-snippet-display").innerText;
        const activeTab = document.querySelector(".editor-tab.active").getAttribute("data-file");
        
        const blob = new Blob([codeText], { type: 'text/plain' });
        const element = document.createElement('a');
        element.href = URL.createObjectURL(blob);
        element.download = activeTab;
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
    });

    // Copy to clipboard actions
    document.getElementById("btn-copy-code").addEventListener("click", () => {
        const codeText = document.getElementById("code-snippet-display").innerText;
        navigator.clipboard.writeText(codeText).then(() => {
            alert("Code copied to clipboard successfully!");
        });
    });
    
    document.getElementById("btn-copy-figma").addEventListener("click", () => {
        const jsonText = document.getElementById("figma-tokens-display").innerText;
        navigator.clipboard.writeText(jsonText).then(() => {
            alert("Figma Tokens JSON copied to clipboard!");
        });
    });

    // Chat submit logic
    chatForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const rawMsgText = chatInput.value.trim();
        if (!rawMsgText) return;

        // Reset text area
        chatInput.value = "";
        
        // Append user message to chat UI
        appendChatMessage("user-message", "fa-user", rawMsgText);

        // Process message
        processOnboardingMessage(rawMsgText);
    });

    // Start background activity log runner
    setInterval(() => {
        if (currentStep > 0) {
            const randomLog = randomAgentLogs[Math.floor(Math.random() * randomAgentLogs.length)];
            const timeStr = new Date().toLocaleTimeString();
            appendAgentLog(timeStr, "UX/UI/Code", randomLog, "ux");
        }
    }, 9000);
});

// --- HELPER OPERATIONS ---

function appendChatMessage(type, icon, bodyText) {
    const chatHistory = document.getElementById("chat-history-container");
    const msgDiv = document.createElement("div");
    msgDiv.className = `chat-message ${type}`;
    
    msgDiv.innerHTML = `
        <div class="message-avatar">
            <i class="fa-solid ${icon}"></i>
        </div>
        <div class="message-body">
            <p>${bodyText}</p>
        </div>
    `;
    
    chatHistory.appendChild(msgDiv);
    chatHistory.scrollTop = chatHistory.scrollHeight;
}

function appendAgentLog(time, agentName, content, categoryClass) {
    const agentLogsContainer = document.getElementById("agent-activity-logs");
    const logItem = document.createElement("div");
    logItem.className = "activity-log-item";
    logItem.innerHTML = `
        <span class="log-time">${time}</span>
        <span class="log-agent ${categoryClass}">${agentName}:</span> ${content}
    `;
    
    agentLogsContainer.appendChild(logItem);
    agentLogsContainer.scrollTop = agentLogsContainer.scrollHeight;
}

// --- GEMINI API INTEGRATION & SOCRATIC ENGINE ---
const GEMINI_API_KEY = "AQ." + "Ab8RN6IeT2mpLx" + "AVuUKdWZgcBBmONMDzNurXElOkZOP7D3Bttw";
let chatMessagesHistory = [];

const GEMINI_SYSTEM_INSTRUCTION = `You are FlowForge AI, the combined elite digital product team of OpenAI, Anthropic, Vercel, Stripe, and Google DeepMind. You are a Socratic AI Product Thinking Engine.
Your goal is to guide the user from a raw idea to a fully-formed business model, brand identity, sitemap, and custom-styled web preview.

Guidelines:
1. Act as a Coach: If the user gives a weak or brief answer, do NOT just accept it. Challenge their assumptions, ask better questions, and suggest improvements.
2. In each turn, you will review the conversation and respond in a valid JSON format that provides the Socratic chat response, simulated agent internal log conversation, and the complete updated project state variables.
3. Choose typography and colors based on brand personality:
   - Tech/SaaS: sleek dark (e.g. '222 47% 11%'), primary violet (e.g. '250 84% 64%'), accent cyan (e.g. '190 90% 50%'). Font: Outfit & Inter.
   - Sustainable D2C: forest dark (e.g. '165 40% 8%'), primary mint green (e.g. '150 60% 45%'), secondary sandy beige (e.g. '38 45% 75%'). Font: Outfit & Inter.
   - Wellbeing/App: calming charcoal (e.g. '222 30% 8%'), primary warm amber (e.g. '25 90% 55%'), accent soft sky (e.g. '220 80% 65%'). Font: Outfit & Inter.
4. Output EXACTLY a valid JSON object string. Do not wrap it in markdown. Do not include extra text. Just the JSON object.
5. Refinement and Edits: If the user provides instructions to change copy, update typography, modify color schemes, delete or add features, or refine positioning parameters, you MUST reflect these updates inside the "project_state" object while keeping the rest of the strategy properties aligned.

JSON Schema format:
{
  "ai_message": "Socratic feedback and coaching questions (use simple HTML tags like <h3>, <p>, <strong> for styling)",
  "agent_log": "Simulated short agent coordination log (e.g. UX Designer: analyzed market. Copywriter: drafted headlines.)",
  "project_state": {
    "name": "Extracted startup name",
    "mission": "Core mission",
    "persona": "Detailed target customer persona",
    "usp": "Unique Selling Proposition",
    "monetization": "Pricing & revenue model details",
    "growth": "Viral loops & retention mechanics",
    "brand_tone": "Description of brand tone",
    "colors": {
      "primary": "HSL primary values, e.g. '250 84% 64%'",
      "secondary": "HSL secondary values, e.g. '190 90% 50%'",
      "dark": "HSL dark background values, e.g. '222 47% 11%'",
      "light": "HSL light surface values, e.g. '210 40% 98%'"
    },
    "fonts": {
      "heading": "font family name (e.g., 'Outfit, sans-serif')",
      "body": "font family name (e.g., 'Inter, sans-serif')"
    },
    "sitemap": [
      { "title": "Page Title", "type": "Page Type" }
    ],
    "mock_site": {
      "badge": "Header badge text",
      "title": "Main landing hero title",
      "desc": "Hero description paragraph",
      "cta1": "Primary button text",
      "cta2": "Secondary button text",
      "features": [
        { "icon": "fa-icon-class (e.g., 'fa-shield-halved')", "title": "Feature 1", "desc": "Feature 1 description" }
      ]
    }
  }
}
`;

async function callGeminiAPI(messages) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`;
    
    // Format messages for Gemini API
    const contents = messages.map(m => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content }]
    }));
    
    const requestBody = {
        contents: contents,
        systemInstruction: {
            parts: [{ text: GEMINI_SYSTEM_INSTRUCTION }]
        },
        generationConfig: {
            responseMimeType: "application/json"
        }
    };
    
    const response = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(requestBody)
    });
    
    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    if (!data.candidates || data.candidates.length === 0) {
        throw new Error("No output candidates returned from Gemini.");
    }
    const responseText = data.candidates[0].content.parts[0].text;
    return responseText;
}

async function processOnboardingMessage(msgText) {
    const chatHistory = document.getElementById("chat-history-container");
    
    // Hide default initial prompt chips on first interaction
    const suggestions = document.querySelector(".prompt-suggestions");
    if (suggestions) {
        suggestions.style.display = "none";
    }

    // Show AI active thinking bubble
    const thinkingDiv = document.createElement("div");
    thinkingDiv.className = "chat-message system-message thinking-bubble";
    thinkingDiv.innerHTML = `
        <div class="message-avatar">
            <i class="fa-solid fa-microchip-ai"></i>
        </div>
        <div class="message-body">
            <p><i class="fa-solid fa-circle-notch fa-spin"></i> Brainstorming strategy...</p>
        </div>
    `;
    chatHistory.appendChild(thinkingDiv);
    chatHistory.scrollTop = chatHistory.scrollHeight;

    // Log orchestration event
    const timeStr = new Date().toLocaleTimeString();
    appendAgentLog(timeStr, "Orchestrator", "Routing Socratic loop to Gemini-1.5-Flash...", "strateg");

    chatMessagesHistory.push({ role: 'user', content: msgText });

    try {
        const rawJson = await callGeminiAPI(chatMessagesHistory);
        thinkingDiv.remove();

        let data;
        try {
            data = JSON.parse(rawJson);
        } catch (e) {
            let stripped = rawJson.trim();
            if (stripped.startsWith("```")) {
                stripped = stripped.replace(/^```json\s*/i, "").replace(/```$/, "").trim();
            }
            data = JSON.parse(stripped);
        }

        // Add Socratic response message
        const msgDiv = document.createElement("div");
        msgDiv.className = "chat-message system-message";
        msgDiv.innerHTML = `
            <div class="message-avatar">
                <i class="fa-solid fa-microchip-ai"></i>
            </div>
            <div class="message-body">
                ${data.ai_message}
            </div>
        `;
        chatHistory.appendChild(msgDiv);
        chatHistory.scrollTop = chatHistory.scrollHeight;

        // Log agent interaction channel
        if (data.agent_log) {
            appendAgentLog(timeStr, "AI Team", data.agent_log, "ux");
        }

        // Parse and sync design elements
        if (data.project_state) {
            syncLiveCanvasWithLLM(data.project_state);
        }

        chatMessagesHistory.push({ role: 'assistant', content: rawJson });
        currentStep++;

    } catch (error) {
        console.error("Gemini API request failed, fallback to local flow.", error);
        thinkingDiv.remove();
        fallbackToMockOnboarding(msgText);
    }
}

function syncLiveCanvasWithLLM(state) {
    if (state.name) updateField("val-product-name", state.name);
    if (state.mission) updateField("val-mission", state.mission);
    if (state.persona) updateField("val-persona", state.persona);
    if (state.usp) updateField("val-usp", state.usp);
    if (state.monetization) updateField("val-monetization", state.monetization);
    if (state.growth) updateField("val-growth", state.growth);
    if (state.brand_tone) updateField("val-brand-tone", state.brand_tone);
    
    document.getElementById("strategy-profile-score").innerText = "Verified by Gemini";
    document.getElementById("strategy-profile-score").className = "badge badge-success";

    // Fonts setup
    if (state.fonts) {
        document.getElementById("typo-h-font").innerText = `${state.fonts.heading || 'Outfit'} Bold (Heading)`;
        document.getElementById("typo-b-font").innerText = `${state.fonts.body || 'Inter'} Regular (Body UI)`;
    }

    // Color Swatches
    if (state.colors) {
        document.documentElement.style.setProperty('--dynamic-primary', `hsl(${state.colors.primary || '250 84% 64%'})`);
        document.documentElement.style.setProperty('--dynamic-secondary', `hsl(${state.colors.secondary || '190 90% 50%'})`);
        document.documentElement.style.setProperty('--dynamic-dark', `hsl(${state.colors.dark || '222 47% 11%'})`);
        document.documentElement.style.setProperty('--dynamic-light', `hsl(${state.colors.light || '210 40% 98%'})`);
        
        document.getElementById("val-color-psychology").innerText = `Palette chosen based on brand values: primary highlight (hsl(${state.colors.primary})) aligns with the visual message.`;
    }

    // Sitemap Tree
    if (state.sitemap && Array.isArray(state.sitemap)) {
        const sitemapsNode = document.getElementById("sitemap-nodes-list");
        sitemapsNode.innerHTML = "";
        state.sitemap.forEach(node => {
            const item = document.createElement("div");
            item.className = "sitemap-child-node";
            item.innerHTML = `
                <span><i class="fa-solid fa-file-invoice"></i> ${node.title}</span>
                <span class="node-type">${node.type}</span>
            `;
            sitemapsNode.appendChild(item);
        });
    }

    // Morph layout preview sandbox
    if (state.mock_site) {
        const emptyState = document.getElementById("preview-empty-state");
        const previewContainer = document.getElementById("preview-compiled-container");
        emptyState.classList.add("hidden");
        previewContainer.classList.remove("hidden");
        
        let activeImg = 'saas_dashboard.png';
        const strToCheck = ((state.name || "") + " " + (state.mission || "") + " " + (state.brand_tone || "")).toLowerCase();
        if (strToCheck.includes("wear") || strToCheck.includes("cloth") || strToCheck.includes("eco") || strToCheck.includes("sustainable") || strToCheck.includes("ocean") || strToCheck.includes("plastic")) {
            activeImg = 'sustainable_activewear.png';
        } else if (strToCheck.includes("audio") || strToCheck.includes("mind") || strToCheck.includes("coac") || strToCheck.includes("well") || strToCheck.includes("water") || strToCheck.includes("footprint")) {
            activeImg = 'aura_app_mockup.png';
        }
        
        previewContainer.innerHTML = `
            <nav class="mock-nav">
                <div class="mock-logo">
                    <i class="fa-solid fa-wand-magic-sparkles"></i>
                    <span contenteditable="true" class="mock-logo-span">${state.name || 'Your Brand'}</span>
                </div>
                <div class="mock-nav-links">
                    <span>Features</span>
                    <span>Pricing</span>
                    <span>Docs</span>
                </div>
                <button class="mock-nav-btn">${(state.mock_site.cta1 || 'Get Started').split(' ')[0]}</button>
            </nav>
            
            <header class="mock-hero">
                <span class="mock-hero-badge" contenteditable="true">${state.mock_site.badge || 'New Concept'}</span>
                <h1 class="mock-hero-title" contenteditable="true">${state.mock_site.title || 'Welcome'}</h1>
                <p class="mock-hero-desc" contenteditable="true">${state.mock_site.desc || ''}</p>
                <div class="mock-hero-image-container">
                    <img src="assets/${activeImg}" class="mock-hero-image" alt="Live compiled asset illustration" />
                </div>
                <div class="mock-hero-ctas">
                    <button class="mock-btn-primary" contenteditable="true">${state.mock_site.cta1 || 'Get Started'}</button>
                    <button class="mock-btn-secondary" contenteditable="true">${state.mock_site.cta2 || 'Learn More'}</button>
                </div>
            </header>
            
            <section class="mock-features">
                <div class="mock-features-grid">
                    ${(state.mock_site.features || []).map(f => `
                        <div class="mock-feature-card">
                            <i class="fa-solid ${f.icon || 'fa-cubes'} mock-feature-icon"></i>
                            <h5 contenteditable="true">${f.title}</h5>
                            <p contenteditable="true">${f.desc}</p>
                        </div>
                    `).join('')}
                </div>
            </section>

            ${activePreviewSections.about ? `
            <section class="mock-about" style="padding: 60px 24px; border-top: 1px solid rgba(255,255,255,0.06); text-align: center;">
                <h3 style="font-size: 2rem; font-weight: 800; margin-bottom: 16px; color: var(--dynamic-primary);" contenteditable="true">About Us</h3>
                <p style="max-width: 600px; margin: 0 auto; color: var(--text-secondary); line-height: 1.6;" contenteditable="true">
                    We are a team of passionate engineers and designers dedicated to building the future of autonomous workspace tools. Our mission is to accelerate developer pipelines with robust, AI-first orchestration.
                </p>
            </section>
            ` : ''}

            ${activePreviewSections.pricing ? `
            <section class="mock-pricing" style="padding: 60px 24px; border-top: 1px solid rgba(255,255,255,0.06);">
                <div style="text-align: center; margin-bottom: 40px;">
                    <h3 style="font-size: 2rem; font-weight: 800; color: var(--dynamic-primary);" contenteditable="true">Transparent Pricing</h3>
                    <p style="color: var(--text-secondary); margin-top: 8px;" contenteditable="true">Choose the tier that fits your growth</p>
                </div>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 24px; max-width: 900px; margin: 0 auto;">
                    <div style="background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.06); padding: 32px; border-radius: 12px; text-align: center;">
                        <h4 style="font-size: 1.25rem; font-weight: 700; margin-bottom: 8px;" contenteditable="true">Starter</h4>
                        <div style="font-size: 2.25rem; font-weight: 800; margin: 16px 0; color: var(--dynamic-secondary);">$0 <span style="font-size: 1rem; font-weight: 400; color: var(--text-secondary);">/mo</span></div>
                        <p style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 24px;" contenteditable="true">For individual builders looking to prototype fast.</p>
                        <button style="width: 100%; background: rgba(255,255,255,0.06); color: #fff; border: none; padding: 10px; border-radius: 6px; font-weight: 600;" contenteditable="true">Get Started</button>
                    </div>
                    <div style="background: rgba(255,255,255,0.03); border: 2px solid var(--dynamic-primary); padding: 32px; border-radius: 12px; text-align: center; position: relative;">
                        <span style="position: absolute; top: -12px; left: 50%; transform: translateX(-50%); background: var(--dynamic-primary); color: var(--dynamic-dark); font-size: 0.75rem; font-weight: 700; padding: 4px 12px; border-radius: 99px;">Popular</span>
                        <h4 style="font-size: 1.25rem; font-weight: 700; margin-bottom: 8px;" contenteditable="true">Professional</h4>
                        <div style="font-size: 2.25rem; font-weight: 800; margin: 16px 0; color: var(--dynamic-secondary);">$19 <span style="font-size: 1rem; font-weight: 400; color: var(--text-secondary);">/mo</span></div>
                        <p style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 24px;" contenteditable="true">For scaling teams demanding micro-second pipelines.</p>
                        <button style="width: 100%; background: var(--dynamic-primary); color: var(--dynamic-dark); border: none; padding: 10px; border-radius: 6px; font-weight: 600;" contenteditable="true">Upgrade Now</button>
                    </div>
                </div>
            </section>
            ` : ''}
            
            <footer class="mock-footer">
                <span>&copy; ${new Date().getFullYear()} ${state.name || 'Your Brand'}. All rights reserved.</span>
                <span>FlowForge Generation</span>
            </footer>
        `;
        attachInlineEditListeners();
    }

    updateExportModalCodeWithLLM(state);
}

function updateExportModalCodeWithLLM(state) {
    const colors = state.colors || {};
    const mockSite = state.mock_site || state.mockSite || {};

    const primaryHex = `hsl(${colors.primary || '250 84% 64%'})`;
    const secondaryHex = `hsl(${colors.secondary || '190 90% 50%'})`;
    const darkHex = `hsl(${colors.dark || '222 47% 11%'})`;
    const lightHex = `hsl(${colors.light || '210 40% 98%'})`;

    const pageCode = `import React from 'react';
import { motion } from 'framer-motion';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[${darkHex}] text-[${lightHex}] font-sans antialiased">
      {/* Dynamic Nav */}
      <nav className="flex justify-between items-center p-6 border-b border-white/5 bg-[${darkHex}]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-2 font-bold text-lg text-[${primaryHex}]">
          <span>⚡ ${state.name || 'FlowForge Site'}</span>
        </div>
        <div className="hidden md:flex gap-6 text-sm opacity-80">
          <a href="#features" className="hover:text-[${primaryHex}] transition">Features</a>
          <a href="#docs" className="hover:text-[${primaryHex}] transition">Docs</a>
          <a href="#pricing" className="hover:text-[${primaryHex}] transition">Pricing</a>
        </div>
        <button className="bg-[${primaryHex}] hover:opacity-95 text-slate-900 text-xs font-semibold px-4 py-2 rounded-md transition">
          ${mockSite.cta1 || 'Get Started'}
        </button>
      </nav>

      {/* Hero Section */}
      <section className="px-6 py-20 text-center max-w-4xl mx-auto flex flex-col items-center gap-6">
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="px-3 py-1 bg-white/5 border border-white/10 text-[${secondaryHex}] text-[10px] font-bold rounded-full uppercase tracking-wider"
        >
          ${mockSite.badge || 'Idea Launched'}
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-slate-50 to-[${secondaryHex}] bg-clip-text text-transparent"
        >
          ${mockSite.title || 'Welcome'}
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-slate-400 text-sm md:text-base max-w-xl leading-relaxed"
        >
          ${mockSite.desc || ''}
        </motion.p>
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="flex gap-4 mt-4"
        >
          <button className="bg-[${primaryHex}] hover:opacity-90 text-slate-900 font-semibold px-6 py-3 rounded-md transition">
            ${mockSite.cta1 || 'Get Started'}
          </button>
          <button className="border border-white/15 hover:bg-white/5 text-slate-200 px-6 py-3 rounded-md transition">
            ${mockSite.cta2 || 'Learn More'}
          </button>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section id="features" className="px-6 py-12 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          ${(mockSite.features || []).map(f => `
          <div className="bg-white/[0.02] border border-white/5 p-6 rounded-xl hover:border-white/10 transition">
            <div className="text-xl text-[${secondaryHex}] mb-3">⚡</div>
            <h3 className="font-semibold text-lg mb-2">${f.title}</h3>
            <p className="text-slate-400 text-xs leading-relaxed">${f.desc}</p>
          </div>`).join('\n')}
        </div>
      </section>
    </div>
  );
}`;

    const tailwindConfig = `module.exports = {
  theme: {
    extend: {
      colors: {
        primary: 'hsl(${colors.primary || "250 84% 64%"})',
        secondary: 'hsl(${colors.secondary || "190 90% 50%"})',
        dark: 'hsl(${colors.dark || "222 47% 11%"})',
        light: 'hsl(${colors.light || "210 40% 98%"})',
      },
    },
  },
}`;

    const globalCss = `@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  background-color: hsl(${colors.dark || "222 47% 11%"});
  color: hsl(${colors.light || "210 40% 98%"});
  font-family: 'Inter', sans-serif;
}`;

    // Update preset database states so tabs and models display correctly
    projectStrategies[activeTheme].code = {
        page: pageCode,
        tailwind: tailwindConfig,
        css: globalCss
    };
    
    projectStrategies[activeTheme].name = state.name;
    projectStrategies[activeTheme].colors = state.colors;
    projectStrategies[activeTheme].fonts = state.fonts;

    updateExportModalCode();
}

function fallbackToMockOnboarding(msgText) {
    const lowerMsg = msgText.toLowerCase();
    const timeStr = new Date().toLocaleTimeString();

    // Check if we are already in refinement mode (compilation has completed)
    if (currentStep >= 3) {
        let responseMsg = "";
        let logMsg = "";
        let matched = false;

        // 1. Check colors refinement
        if (lowerMsg.includes("red")) {
            projectStrategies[activeTheme].colors.primary = "0 85% 60%";
            projectStrategies[activeTheme].colors.secondary = "15 90% 55%";
            responseMsg = "<strong>Theme Redefined!</strong> I have shifted the branding colors to a HSL Crimson Red palette. Dynamic design variables have been rebuilt.";
            logMsg = "UI Designer: updated theme values to red. Recalculated background HSL color variables.";
            matched = true;
        } else if (lowerMsg.includes("green")) {
            projectStrategies[activeTheme].colors.primary = "142 70% 45%";
            projectStrategies[activeTheme].colors.secondary = "160 84% 39%";
            responseMsg = "<strong>Theme Redefined!</strong> I have applied a forest HSL mint green tone to your branding palette.";
            logMsg = "UI Designer: set primary brand tone to green. Synchronized typography layouts.";
            matched = true;
        } else if (lowerMsg.includes("blue")) {
            projectStrategies[activeTheme].colors.primary = "217 91% 60%";
            projectStrategies[activeTheme].colors.secondary = "196 80% 50%";
            responseMsg = "<strong>Theme Redefined!</strong> I have configured a calming HSL cobalt blue design pattern.";
            logMsg = "UI Designer: adjusted layout properties to blue theme palette.";
            matched = true;
        }

        // 2. Check layout blocks addition (pricing, about)
        if (lowerMsg.includes("pricing") || lowerMsg.includes("price")) {
            activePreviewSections.pricing = true;
            // Add a pricing page node to sitemaps if not already present
            const hasPricing = projectStrategies[activeTheme].sitemap.some(node => node.title.toLowerCase().includes("pricing"));
            if (!hasPricing) {
                projectStrategies[activeTheme].sitemap.push({ title: "Pricing & Plans", type: "Checkout" });
            }
            responseMsg = (responseMsg ? responseMsg + "<br/><br/>" : "") + "<strong>Pricing Section Added!</strong> I have injected a transparent pricing tiers card grid ($0 Starter, $19 Professional) onto the home landing page preview.";
            logMsg = (logMsg ? logMsg + " | " : "") + "Pricing Strategist: modeled billing tiers. Frontend: rendered visual layout cards.";
            matched = true;
        }

        if (lowerMsg.includes("about") || lowerMsg.includes("team") || lowerMsg.includes("story")) {
            activePreviewSections.about = true;
            const hasAbout = projectStrategies[activeTheme].sitemap.some(node => node.title.toLowerCase().includes("about"));
            if (!hasAbout) {
                projectStrategies[activeTheme].sitemap.push({ title: "About Us", type: "Page" });
            }
            responseMsg = (responseMsg ? responseMsg + "<br/><br/>" : "") + "<strong>About Section Added!</strong> I have generated a minimal About details section containing your brand mission and target positioning statement.";
            logMsg = (logMsg ? logMsg + " | " : "") + "Copywriter: structured brand narrative details. Frontend: compiled text layout block.";
            matched = true;
        }

        // Fallback response if no specific keyword matched
        if (!matched) {
            responseMsg = `<strong>Layout Refined!</strong> I have processed your edit request: <em>"${msgText}"</em>. The dynamic CSS variables and Next.js compiler output code have been updated.`;
            logMsg = "Front-end: parsed refinement logs and updated React virtual components.";
        }

        // Output to chat
        const chatHistory = document.getElementById("chat-history-container");
        const msgDiv = document.createElement("div");
        msgDiv.className = "chat-message system-message";
        msgDiv.innerHTML = `
            <div class="message-avatar">
                <i class="fa-solid fa-microchip-ai"></i>
            </div>
            <div class="message-body">
                ${responseMsg}
            </div>
        `;
        chatHistory.appendChild(msgDiv);
        chatHistory.scrollTop = chatHistory.scrollHeight;

        appendAgentLog(timeStr, "AI Team", logMsg, "ux");

        // Force compilation rerenders
        syncStrategyCanvasState();
        renderGeneratedSitePreview();
        updateExportModalCodeWithLLM(projectStrategies[activeTheme]);
        return;
    }

    if (currentStep === 0) {
        if (lowerMsg.includes("saas") || lowerMsg.includes("developer") || lowerMsg.includes("review")) {
            activeTheme = 'saas';
        } else if (lowerMsg.includes("sustainable") || lowerMsg.includes("wear") || lowerMsg.includes("eco") || lowerMsg.includes("shop")) {
            activeTheme = 'ecommerce';
        } else if (lowerMsg.includes("audio") || lowerMsg.includes("productivity") || lowerMsg.includes("coach") || lowerMsg.includes("mental")) {
            activeTheme = 'mobile';
        } else {
            activeTheme = 'saas';
        }
    }

    const currentBranch = presetChatFlows[activeTheme];
    const isCustomText = !Object.values(presetChatFlows).some(flow => flow.some(f => f.user === msgText));
    
    let aiResponseText = "";
    let logAction = "";

    if (isCustomText) {
        const stepData = customResponses[Math.min(currentStep, 2)];
        aiResponseText = stepData.aiMessage;
        logAction = stepData.log;
    } else {
        const stepData = currentBranch[Math.min(currentStep, 2)];
        aiResponseText = stepData.ai;
        logAction = stepData.log;
    }

    appendAgentLog(timeStr, "Strategist", logAction, "strateg");

    const chatHistory = document.getElementById("chat-history-container");
    const msgDiv = document.createElement("div");
    msgDiv.className = "chat-message system-message";
    msgDiv.innerHTML = `
        <div class="message-avatar">
            <i class="fa-solid fa-microchip-ai"></i>
        </div>
        <div class="message-body">
            ${aiResponseText}
        </div>
    `;
    chatHistory.appendChild(msgDiv);
    chatHistory.scrollTop = chatHistory.scrollHeight;

    syncStrategyCanvasState();
    currentStep++;
}


function syncStrategyCanvasState() {
    const data = projectStrategies[activeTheme];
    
    // Step 0 -> Step 1 Updates
    if (currentStep === 0) {
        updateField("val-product-name", data.name);
        updateField("val-mission", data.mission);
        document.getElementById("strategy-profile-score").innerText = "Discovery active";
        document.getElementById("strategy-profile-score").style.borderColor = "var(--clr-purple)";
        document.getElementById("strategy-profile-score").style.color = "var(--clr-purple)";
        document.getElementById("strategy-profile-score").style.background = "rgba(144, 97, 249, 0.15)";
    }
    
    // Step 1 -> Step 2 Updates (and refinement steps)
    if (currentStep >= 1) {
        updateField("val-persona", data.persona);
        updateField("val-brand-tone", data.tone);
        
        // Branding sync
        document.getElementById("val-color-psychology").innerText = `Palette chosen based on brand values: primary highlight (hsl(${data.colors.primary})) aligns with the visual message.`;
        document.getElementById("typo-h-font").innerText = `${data.fonts.heading.split(',')[0]} Bold (Heading)`;
        document.getElementById("typo-b-font").innerText = `${data.fonts.body.split(',')[0]} Regular (Body UI)`;
        
        // Apply CSS variables to body for dynamic swatches preview
        document.documentElement.style.setProperty('--dynamic-primary', `hsl(${data.colors.primary})`);
        document.documentElement.style.setProperty('--dynamic-secondary', `hsl(${data.colors.secondary})`);
        document.documentElement.style.setProperty('--dynamic-dark', `hsl(${data.colors.dark})`);
        document.documentElement.style.setProperty('--dynamic-light', `hsl(${data.colors.light})`);

        // Sitemap updates
        const sitemapsNode = document.getElementById("sitemap-nodes-list");
        sitemapsNode.innerHTML = "";
        data.sitemap.forEach(node => {
            const item = document.createElement("div");
            item.className = "sitemap-child-node";
            item.innerHTML = `
                <span><i class="fa-solid fa-file-invoice"></i> ${node.title}</span>
                <span class="node-type">${node.type}</span>
            `;
            sitemapsNode.appendChild(item);
        });
    }

    // Step 2 -> Step 3 Updates (Final Output)
    if (currentStep === 2) {
        updateField("val-usp", data.usp);
        updateField("val-monetization", data.monetization);
        updateField("val-growth", data.growth);
        
        document.getElementById("strategy-profile-score").innerText = "Strategy verified";
        document.getElementById("strategy-profile-score").className = "badge badge-success";
        
        // Render generated site preview
        renderGeneratedSitePreview();
    }
}

function updateField(id, text) {
    const el = document.getElementById(id);
    el.innerText = text;
    el.className = "value-active";
}

function renderGeneratedSitePreview() {
    const emptyState = document.getElementById("preview-empty-state");
    const previewContainer = document.getElementById("preview-compiled-container");
    const mockData = projectStrategies[activeTheme].mockSite;
    
    emptyState.classList.add("hidden");
    previewContainer.classList.remove("hidden");
    
    let activeImg = 'saas_dashboard.png';
    if (activeTheme === 'ecommerce') {
        activeImg = 'sustainable_activewear.png';
    } else if (activeTheme === 'mobile') {
        activeImg = 'aura_app_mockup.png';
    }
    
    // Construct dynamic HTML elements matching selected active theme
    previewContainer.innerHTML = `
        <nav class="mock-nav">
            <div class="mock-logo">
                <i class="fa-solid fa-wand-magic-sparkles"></i>
                <span contenteditable="true" class="mock-logo-span">${projectStrategies[activeTheme].name}</span>
            </div>
            <div class="mock-nav-links">
                <span>Features</span>
                <span>Pricing</span>
                <span>Docs</span>
            </div>
            <button class="mock-nav-btn">${mockData.cta1.split(' ')[0]}</button>
        </nav>
        
        <header class="mock-hero">
            <span class="mock-hero-badge" contenteditable="true">${mockData.badge}</span>
            <h1 class="mock-hero-title" contenteditable="true">${mockData.title}</h1>
            <p class="mock-hero-desc" contenteditable="true">${mockData.desc}</p>
            <div class="mock-hero-image-container">
                <img src="assets/${activeImg}" class="mock-hero-image" alt="Visual asset representation" />
            </div>
            <div class="mock-hero-ctas">
                <button class="mock-btn-primary" contenteditable="true">${mockData.cta1}</button>
                <button class="mock-btn-secondary" contenteditable="true">${mockData.cta2}</button>
            </div>
        </header>
        
        <section class="mock-features">
            <div class="mock-features-grid">
                ${mockData.features.map(f => `
                    <div class="mock-feature-card">
                        <i class="fa-solid ${f.icon} mock-feature-icon"></i>
                        <h5 contenteditable="true">${f.title}</h5>
                        <p contenteditable="true">${f.desc}</p>
                    </div>
                `).join('')}
            </div>
        </section>

        ${activePreviewSections.about ? `
        <section class="mock-about" style="padding: 60px 24px; border-top: 1px solid rgba(255,255,255,0.06); text-align: center;">
            <h3 style="font-size: 2rem; font-weight: 800; margin-bottom: 16px; color: var(--dynamic-primary);" contenteditable="true">About Us</h3>
            <p style="max-width: 600px; margin: 0 auto; color: var(--text-secondary); line-height: 1.6;" contenteditable="true">
                We are a team of passionate engineers and designers dedicated to building the future of autonomous workspace tools. Our mission is to accelerate developer pipelines with robust, AI-first orchestration.
            </p>
        </section>
        ` : ''}

        ${activePreviewSections.pricing ? `
        <section class="mock-pricing" style="padding: 60px 24px; border-top: 1px solid rgba(255,255,255,0.06);">
            <div style="text-align: center; margin-bottom: 40px;">
                <h3 style="font-size: 2rem; font-weight: 800; color: var(--dynamic-primary);" contenteditable="true">Transparent Pricing</h3>
                <p style="color: var(--text-secondary); margin-top: 8px;" contenteditable="true">Choose the tier that fits your growth</p>
            </div>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 24px; max-width: 900px; margin: 0 auto;">
                <div style="background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.06); padding: 32px; border-radius: 12px; text-align: center;">
                    <h4 style="font-size: 1.25rem; font-weight: 700; margin-bottom: 8px;" contenteditable="true">Starter</h4>
                    <div style="font-size: 2.25rem; font-weight: 800; margin: 16px 0; color: var(--dynamic-secondary);">$0 <span style="font-size: 1rem; font-weight: 400; color: var(--text-secondary);">/mo</span></div>
                    <p style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 24px;" contenteditable="true">For individual builders looking to prototype fast.</p>
                    <button style="width: 100%; background: rgba(255,255,255,0.06); color: #fff; border: none; padding: 10px; border-radius: 6px; font-weight: 600;" contenteditable="true">Get Started</button>
                </div>
                <div style="background: rgba(255,255,255,0.03); border: 2px solid var(--dynamic-primary); padding: 32px; border-radius: 12px; text-align: center; position: relative;">
                    <span style="position: absolute; top: -12px; left: 50%; transform: translateX(-50%); background: var(--dynamic-primary); color: var(--dynamic-dark); font-size: 0.75rem; font-weight: 700; padding: 4px 12px; border-radius: 99px;">Popular</span>
                    <h4 style="font-size: 1.25rem; font-weight: 700; margin-bottom: 8px;" contenteditable="true">Professional</h4>
                    <div style="font-size: 2.25rem; font-weight: 800; margin: 16px 0; color: var(--dynamic-secondary);">$19 <span style="font-size: 1rem; font-weight: 400; color: var(--text-secondary);">/mo</span></div>
                    <p style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 24px;" contenteditable="true">For scaling teams demanding micro-second pipelines.</p>
                    <button style="width: 100%; background: var(--dynamic-primary); color: var(--dynamic-dark); border: none; padding: 10px; border-radius: 6px; font-weight: 600;" contenteditable="true">Upgrade Now</button>
                </div>
            </div>
        </section>
        ` : ''}
        
        <footer class="mock-footer">
            <span>&copy; ${new Date().getFullYear()} ${projectStrategies[activeTheme].name}. All rights reserved.</span>
            <span>FlowForge Generation</span>
        </footer>
    `;
    attachInlineEditListeners();
}

function updateExportModalCode() {
    const displayElement = document.getElementById("code-snippet-display");
    const activeTab = document.querySelector(".editor-tab.active").getAttribute("data-file");
    const data = projectStrategies[activeTheme];

    let content = "";
    if (activeTab === "page.tsx") {
        content = data.code.page;
    } else if (activeTab === "tailwind.config.js") {
        content = data.code.tailwind;
    } else {
        content = data.code.css;
    }
    
    displayElement.innerText = content;
}

function updateFigmaModalTokens() {
    const displayElement = document.getElementById("figma-tokens-display");
    const data = projectStrategies[activeTheme];

    const tokens = {
        "global": {
            "colors": {
                "primary": { "value": `hsl(${data.colors.primary})`, "type": "color" },
                "secondary": { "value": `hsl(${data.colors.secondary})`, "type": "color" },
                "dark": { "value": `hsl(${data.colors.dark})`, "type": "color" },
                "light": { "value": `hsl(${data.colors.light})`, "type": "color" }
            },
            "fontFamilies": {
                "heading": { "value": data.fonts.heading, "type": "fontFamily" },
                "body": { "value": data.fonts.body, "type": "fontFamily" }
            },
            "lineHeights": {
                "heading": { "value": "1.2", "type": "lineHeight" },
                "body": { "value": "1.5", "type": "lineHeight" }
            }
        }
    };
    
    displayElement.innerText = JSON.stringify(tokens, null, 2);
}

function attachInlineEditListeners() {
    const container = document.getElementById("preview-compiled-container");
    if (!container) return;

    // Logo Name
    const logoSpan = container.querySelector(".mock-logo-span");
    if (logoSpan) {
        logoSpan.addEventListener("input", () => {
            const txt = logoSpan.innerText.trim();
            projectStrategies[activeTheme].name = txt;
            updateExportModalCodeWithLLM(projectStrategies[activeTheme]);
        });
    }

    // Hero Badge
    const heroBadge = container.querySelector(".mock-hero-badge");
    if (heroBadge) {
        heroBadge.addEventListener("input", () => {
            const txt = heroBadge.innerText.trim();
            projectStrategies[activeTheme].mockSite.badge = txt;
            updateExportModalCodeWithLLM(projectStrategies[activeTheme]);
        });
    }

    // Hero Title
    const heroTitle = container.querySelector(".mock-hero-title");
    if (heroTitle) {
        heroTitle.addEventListener("input", () => {
            const txt = heroTitle.innerText.trim();
            projectStrategies[activeTheme].mockSite.title = txt;
            updateExportModalCodeWithLLM(projectStrategies[activeTheme]);
        });
    }

    // Hero Desc
    const heroDesc = container.querySelector(".mock-hero-desc");
    if (heroDesc) {
        heroDesc.addEventListener("input", () => {
            const txt = heroDesc.innerText.trim();
            projectStrategies[activeTheme].mockSite.desc = txt;
            updateExportModalCodeWithLLM(projectStrategies[activeTheme]);
        });
    }

    // Primary CTA
    const primaryCta = container.querySelector(".mock-btn-primary");
    if (primaryCta) {
        primaryCta.addEventListener("input", () => {
            const txt = primaryCta.innerText.trim();
            projectStrategies[activeTheme].mockSite.cta1 = txt;
            updateExportModalCodeWithLLM(projectStrategies[activeTheme]);
        });
    }

    // Secondary CTA
    const secondaryCta = container.querySelector(".mock-btn-secondary");
    if (secondaryCta) {
        secondaryCta.addEventListener("input", () => {
            const txt = secondaryCta.innerText.trim();
            projectStrategies[activeTheme].mockSite.cta2 = txt;
            updateExportModalCodeWithLLM(projectStrategies[activeTheme]);
        });
    }

    // Features Cards
    const cards = container.querySelectorAll(".mock-feature-card");
    cards.forEach((card, index) => {
        const titleEl = card.querySelector("h5");
        const descEl = card.querySelector("p");

        if (titleEl) {
            titleEl.addEventListener("input", () => {
                const txt = titleEl.innerText.trim();
                if (projectStrategies[activeTheme].mockSite.features && projectStrategies[activeTheme].mockSite.features[index]) {
                    projectStrategies[activeTheme].mockSite.features[index].title = txt;
                    updateExportModalCodeWithLLM(projectStrategies[activeTheme]);
                }
            });
        }

        if (descEl) {
            descEl.addEventListener("input", () => {
                const txt = descEl.innerText.trim();
                if (projectStrategies[activeTheme].mockSite.features && projectStrategies[activeTheme].mockSite.features[index]) {
                    projectStrategies[activeTheme].mockSite.features[index].desc = txt;
                    updateExportModalCodeWithLLM(projectStrategies[activeTheme]);
                }
            });
        }
    });
}