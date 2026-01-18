import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Play, Star, Clock, Users, ChevronRight, ShieldCheck } from "lucide-react";

const Stable3DCard = () => {
  const cardRef = useRef(null);

  // Motion values
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Softer spring = stable
  const mouseX = useSpring(x, { stiffness: 80, damping: 25 });
  const mouseY = useSpring(y, { stiffness: 80, damping: 25 });

  // Reduced rotation
  const rotateX = useTransform(mouseY, [-0.5, 0.5], ["6deg", "-6deg"]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-6deg", "6deg"]);

  // Very subtle depth
  const imageOffset = useTransform(mouseX, [-0.5, 0.5], ["-4px", "4px"]);
  const contentOffset = useTransform(mouseX, [-0.5, 0.5], ["-6px", "6px"]);
  const shineX = useTransform(mouseX, [-0.5, 0.5], ["-20%", "120%"]);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();

    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;

    x.set(px);
    y.set(py);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#f1f5f9] p-6 perspective-[1400px]">

      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={reset}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative w-full max-w-[400px] bg-white rounded-[2.3rem] p-3 shadow-[0_25px_60px_rgba(0,0,0,0.08)] border border-slate-100"
      >

        {/* Light reflection */}
        <motion.div
          style={{ left: shineX }}
          className="absolute inset-y-0 w-32 bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-40 pointer-events-none"
        />

        {/* Image */}
        <motion.div
          style={{ transformZ: "25px", x: imageOffset }}
          className="relative h-56 rounded-[1.9rem] overflow-hidden"
        >
          <img
            src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=800"
            alt="course"
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
            <div className="w-14 h-14 bg-white/90 rounded-full flex items-center justify-center shadow-xl">
              <Play size={22} className="ml-1 text-slate-800" />
            </div>
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          style={{ transformZ: "45px", x: contentOffset }}
          className="p-6"
        >

          {/* Category + rating */}
          <div className="flex justify-between items-center mb-4">
            <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-indigo-50 text-indigo-600">
              UI / UX Design
            </span>

            <div className="flex items-center gap-1 text-sm font-bold text-slate-700">
              <Star size={14} className="text-amber-500 fill-amber-500" />
              4.9
            </div>
          </div>

          {/* Title */}
          <h3 className="text-xl font-extrabold text-slate-900 leading-snug mb-2">
            Design Systems Masterclass
          </h3>

          <p className="text-sm text-slate-500 mb-5">
            Build scalable & consistent UI systems used by top tech companies.
          </p>

          {/* Stats */}
          <div className="flex items-center gap-5 text-slate-500 text-xs border-y py-3 mb-6">
            <span className="flex items-center gap-1">
              <Clock size={14} /> 24h
            </span>
            <span className="flex items-center gap-1">
              <Users size={14} /> 1.2k students
            </span>

            <ShieldCheck size={16} className="ml-auto text-emerald-500" />
          </div>

          {/* Price + CTA */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-400 line-through">$199</p>
              <p className="text-2xl font-black text-slate-900">$49.99</p>
            </div>

            <motion.button
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              className="h-12 w-12 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition"
            >
              <ChevronRight size={22} />
            </motion.button>
          </div>

        </motion.div>

        {/* Subtle border highlight */}
        <div className="absolute inset-0 rounded-[2.3rem] border border-white/60 pointer-events-none" />

      </motion.div>
    </div>
  );
};

export default Stable3DCard;
