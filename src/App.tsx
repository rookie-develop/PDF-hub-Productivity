/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { FileImage, FileStack, ArrowRight, CheckCircle2, Shield, Zap } from "lucide-react";

const TOOLS = [
  {
    id: "image-to-pdf",
    title: "Image to PDF",
    description: "Convert JPG, PNG, BMP, and more to high-quality PDF documents instantly.",
    icon: <FileImage className="w-8 h-8 text-blue-500" />,
    link: "https://my-pdf-studio.vercel.app/",
    color: "bg-blue-50/50",
    borderColor: "border-blue-100",
  },
  {
    id: "merge-pdf",
    title: "Merge PDF",
    description: "Combine multiple PDF files into one single document in seconds.",
    icon: <FileStack className="w-8 h-8 text-indigo-500" />,
    link: "https://merge-pdf-premium.vercel.app/",
    color: "bg-indigo-50/50",
    borderColor: "border-indigo-100",
  },
];

const FEATURES = [
  {
    title: "Fast & Reliable",
    description: "Optimized processing for the quickest results without compromising quality.",
    icon: <Zap className="w-5 h-5 text-amber-500" />,
  },
  {
    title: "Secure Processing",
    description: "Your files are processed securely and never stored on our servers.",
    icon: <Shield className="w-5 h-5 text-emerald-500" />,
  },
  {
    title: "Easy to Use",
    description: "Simple drag-and-drop interfaces designed for maximum productivity.",
    icon: <CheckCircle2 className="w-5 h-5 text-indigo-500" />,
  },
];

export default function App() {
  return (
    <div className="min-h-screen bg-[#F9FAFB] font-sans text-slate-900">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <FileStack className="text-white w-5 h-5" />
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900">PDF Hub</span>
            </div>
            <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
              <a href="#" className="hover:text-blue-600 transition-colors">Solutions</a>
              <a href="#" className="hover:text-blue-600 transition-colors">Pricing</a>
              <a href="#" className="hover:text-blue-600 transition-colors">About</a>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-all shadow-lg shadow-blue-200">
                Get Started
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-20 pb-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 mb-6">
              Every tool you need to <br />
              <span className="text-blue-600">work with PDFs</span>
            </h1>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-10">
              PDF Hub is your all-in-one productivity suite for managing documents. 
              Fast, secure, and incredibly easy to use.
            </p>
          </motion.div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-0 opacity-10 pointer-events-none">
          <div className="absolute top-20 left-1/4 w-64 h-64 bg-blue-400 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-400 rounded-full blur-3xl" />
        </div>
      </header>

      {/* Tools Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {TOOLS.map((tool, index) => (
            <motion.a
              key={tool.id}
              href={tool.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className={`group relative p-8 rounded-3xl border ${tool.borderColor} ${tool.color} hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col items-start`}
              id={tool.id}
            >
              <div className="p-4 bg-white rounded-2xl shadow-sm mb-6 group-hover:scale-110 transition-transform duration-300">
                {tool.icon}
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">{tool.title}</h3>
              <p className="text-slate-600 mb-8 leading-relaxed">
                {tool.description}
              </p>
              <div className="mt-auto flex items-center text-slate-900 font-semibold group-hover:gap-2 transition-all">
                Launch Tool <ArrowRight className="w-4 h-4 ml-2 opacity-0 group-hover:opacity-100 transition-all" />
              </div>
            </motion.a>
          ))}
        </div>

        {/* Features Section */}
        <section className="mt-32">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">Why choose PDF Hub?</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {FEATURES.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col items-center text-center"
              >
                <div className="w-12 h-12 rounded-full bg-white shadow-sm border border-slate-100 flex items-center justify-center mb-6">
                  {feature.icon}
                </div>
                <h4 className="text-lg font-bold text-slate-900 mb-2">{feature.title}</h4>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center">
                <FileStack className="text-white w-4 h-4" />
              </div>
              <span className="text-lg font-bold text-white">PDF Hub</span>
            </div>
            <div className="flex gap-8 text-sm">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
            </div>
            <p className="text-sm">
              © {new Date().getFullYear()} PDF Hub. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
