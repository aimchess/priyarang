"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  Clock, 
  CalendarCheck, 
  MessageSquare, 
  CreditCard, 
  Gamepad2, 
  VolumeX, 
  Laptop, 
  Users, 
  Trophy, 
  Heart,
  ShieldCheck
} from "lucide-react";

const policies = [
  {
    id: "01",
    title: "Punctuality",
    desc: "Students should join the class on time. Late entry may disturb the learning flow for everyone.",
    icon: <Clock className="w-6 h-6 text-blue-600" />,
    color: "border-blue-200"
  },
  {
    id: "02",
    title: "Regular Attendance",
    desc: "Consistency is key to mastery. If a student needs to miss a class, parents should inform the coach in advance.",
    icon: <CalendarCheck className="w-6 h-6 text-emerald-600" />,
    color: "border-emerald-200"
  },
  {
    id: "03",
    title: "Leave Policy",
    desc: "Leaves must be informed in advance. Only long, pre-planned leaves (vacations/exams) may be considered for fee exemption.",
    icon: <MessageSquare className="w-6 h-6 text-purple-600" />,
    color: "border-purple-200"
  },
  {
    id: "04",
    title: "Fee Policy",
    desc: "Monthly fees must be paid in advance to ensure classes continue without any interruption.",
    icon: <CreditCard className="w-6 h-6 text-amber-600" />,
    color: "border-amber-200"
  },
  {
    id: "05",
    title: "Practice Support",
    desc: "We encourage parents to ensure students practice at home. Chess is a muscle that grows with use!",
    icon: <Gamepad2 className="w-6 h-6 text-orange-600" />,
    color: "border-orange-200"
  },
  {
    id: "06",
    title: "Class Environment",
    desc: "Students should attend classes in a quiet, dedicated place with minimal distractions for maximum focus.",
    icon: <VolumeX className="w-6 h-6 text-red-600" />,
    color: "border-red-200"
  },
  {
    id: "07",
    title: "Device Readiness",
    desc: "For online classes, ensure a stable internet connection, charged device, and updated apps before the start time.",
    icon: <Laptop className="w-6 h-6 text-indigo-600" />,
    color: "border-indigo-200"
  },
  {
    id: "08",
    title: "Respectful Communication",
    desc: "Parents and students should maintain respectful communication with coaches and fellow academy peers.",
    icon: <Users className="w-6 h-6 text-teal-600" />,
    color: "border-teal-200"
  },
  {
    id: "09",
    title: "Tournament Participation",
    desc: "We highly encourage participating in tournaments to gain practical experience and resilience.",
    icon: <Trophy className="w-6 h-6 text-yellow-600" />,
    color: "border-yellow-200"
  },
  {
    id: "10",
    title: "Positive Support",
    desc: "Focus on learning and improvement. Encourage the effort and the strategy, not just the win.",
    icon: <Heart className="w-6 h-6 text-pink-600" />,
    color: "border-pink-200"
  }
];

export default function PolicyPage() {
  return (
    <div className="min-h-screen bg-[#FDFBF7] pt-32 pb-20 font-sans">
      <div className="container mx-auto px-6 max-w-7xl">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 bg-blue-50 text-[#2563EB] px-5 py-2 rounded-full border-2 border-blue-100 mb-6"
          >
            <ShieldCheck size={16} />
            <span className="text-xs font-black uppercase tracking-widest">Academy Standards</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black text-slate-900 leading-tight mb-6"
          >
            Our Parent <span className="text-[#2563EB]">Policies</span><span className="text-[#f2a134]">.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-500 font-bold"
          >
            We believe that the best results come from a strong partnership between the academy, the student, and the parents.
          </motion.p>
        </div>

        {/* Policies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {policies.map((policy, index) => (
            <motion.div
              key={policy.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="group"
            >
              <div className={`h-full bg-white p-8 rounded-[2rem] border-b-8 border-r-4 border-slate-200 ${policy.color} hover:translate-y-[-5px] transition-all duration-300`}>
                <div className="flex items-start justify-between mb-6">
                  <div className="p-3 bg-slate-50 rounded-2xl group-hover:scale-110 transition-transform">
                    {policy.icon}
                  </div>
                  <span className="text-3xl font-black text-slate-100 group-hover:text-slate-200 transition-colors">
                    {policy.id}
                  </span>
                </div>
                
                <h3 className="text-xl font-black text-slate-900 mb-4 uppercase tracking-tight">
                  {policy.title}
                </h3>
                
                <p className="text-slate-600 font-bold leading-relaxed">
                  {policy.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer Note */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-20 p-8 md:p-12 bg-white rounded-[3rem] border-4 border-dashed border-slate-200 text-center"
        >
          <h4 className="text-2xl font-black text-slate-900 mb-4">Have Questions?</h4>
          <p className="text-slate-500 font-bold max-w-xl mx-auto mb-8">
            These policies help us maintain a world-class learning environment for your child. If you need clarification on any point, please reach out to our support team.
          </p>
          <button className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest hover:bg-[#2563EB] transition-colors shadow-xl">
            Contact Support
          </button>
        </motion.div>
      </div>
    </div>
  );
}