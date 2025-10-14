import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Play, Network, Search, Target, Zap } from "lucide-react";

interface WelcomeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function WelcomeModal({ isOpen, onClose }: WelcomeModalProps) {
  if (!isOpen) return null;

  const features = [
    {
      icon: <Network className="w-6 h-6" />,
      title: "Interactive Graph",
      description: "Click, drag, zoom, and explore the strategy visually.",
      color: "bg-purple-500",
    },
    {
      icon: <Search className="w-6 h-6" />,
      title: "Smart Search",
      description: "Find nodes instantly with semantic search.",
      color: "bg-green-500",
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "Path Finding",
      description: "Discover connections between any two elements.",
      color: "bg-purple-500",
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "GraphRAG Insights",
      description: "AI-powered analysis of strategic relationships.",
      color: "bg-yellow-500",
    },
  ];

  const tips = [
    "Click any node to view details and relationships",
    "Use search to find specific pillars or objectives",
    "Enable path mode to find connections between nodes",
  ];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        style={{
          background: "rgba(0, 0, 0, 0.8)",
          backdropFilter: "blur(10px)",
        }}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="relative w-full max-w-4xl bg-gradient-to-br from-purple-900/90 to-blue-900/90 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl overflow-hidden"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
          >
            <X className="w-5 h-5 text-white" />
          </button>

          <div className="p-8">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                  <Network className="w-6 h-6 text-white" />
                </div>
                <h1 className="text-3xl font-bold text-white">
                  Welcome to NDS3 Knowledge Graph
                </h1>
              </div>
              <p className="text-lg text-purple-200 mb-2">
                Qatar National Development Strategy 2024-2030
              </p>
              <p className="text-gray-300 max-w-2xl mx-auto">
                Explore Qatar's strategic vision through an interactive,
                AI-powered knowledge graph. Discover relationships between
                pillars, objectives, and initiatives using advanced GraphRAG
                patterns.
              </p>
            </div>

            {/* Feature cards */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="glass-card p-4 flex items-center gap-3"
                >
                  <div className={`p-2 rounded-lg ${feature.color}`}>
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-gray-300">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Quick tips */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-white mb-4">
                Quick Tips
              </h3>
              <div className="space-y-2">
                {tips.map((tip, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 text-gray-300"
                  >
                    <span className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center text-xs font-bold text-white">
                      {index + 1}
                    </span>
                    <span>{tip}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Button */}
            <div className="text-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onClose}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3 rounded-xl font-semibold flex items-center gap-2 mx-auto transition-all duration-300"
              >
                <Play className="w-5 h-5" />
                Start Exploring
              </motion.button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
