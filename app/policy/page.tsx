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
  ShieldCheck,
  UserCheck,
  Scale,
  RefreshCcw,
  FileText,
  Lock,
  Eye,
  Mail
} from "lucide-react";
import Link from "next/link";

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
    title: "Trainer Assignment",
    desc: "Classes for the same batch may occasionally be conducted by different trainers from the PriyaRang Academy team.",
    icon: <UserCheck className="w-6 h-6 text-indigo-600" />,
    color: "border-indigo-200"
  },
  {
    id: "05",
    title: "Class Environment",
    desc: "Students should attend classes in a quiet, dedicated place with minimal distractions for maximum focus.",
    icon: <VolumeX className="w-6 h-6 text-red-600" />,
    color: "border-red-200"
  },
  {
    id: "06",
    title: "Device Readiness",
    desc: "For online classes, ensure a stable internet connection, charged device, and updated apps before the start time.",
    icon: <Laptop className="w-6 h-6 text-cyan-600" />,
    color: "border-cyan-200"
  },
  {
    id: "07",
    title: "Batch Optimization",
    desc: "Ratio is 1:4 for younger children and 1:6 for older students to ensure personalized attention and growth.",
    icon: <Scale className="w-6 h-6 text-teal-600" />,
    color: "border-teal-200"
  },
  {
    id: "08",
    title: "Tournament Focus",
    desc: "We highly encourage participating in tournaments to gain practical experience and resilience.",
    icon: <Trophy className="w-6 h-6 text-yellow-600" />,
    color: "border-amber-200"
  },
  {
  id: "9",
  title: "Student Achievements",
  desc: "Photos of students receiving prizes or participating in academy activities may be published on our website to celebrate their achievements. If any parent or guardian prefers that their child’s photo not be displayed, they may inform the academy and the request will be respected.",
  icon: <Trophy className="w-6 h-6 text-yellow-600" />,
  color: "border-yellow-200"
},
  {
    id: "10",
    title: "Fee Policy",
    desc: "Fees paid through the website are processed through secure payment gateways. Any applicable transaction charges will be borne by the payer. Fees are generally non-refundable once paid. Access to classes will be provided only after successful payment confirmation. Monthly fees must be paid in advance to ensure classes continue without interruption. Your monthly fee is fixed for the first year. After one year, fees may be updated as per the academy’s policy",
    icon: <RefreshCcw className="w-6 h-6 text-pink-600" />,
    color: "border-amber-200"
  },
  {
    id: "11",
    title: "Course Duration",
    desc: "Course duration may vary depending on the student's age, learning pace, and level of self-practice.",
    icon: <Clock className="w-6 h-6 text-blue-600" />,
    color: "border-blue-200"
  },
  {
    id: "12",
    title: "Class Duration Policy",
    desc: "1:1 and 1:2 classes are usually 40 minutes per session. Group classes run for 1 hour per session, with weekly 2 hours of training (8 sessions per month).",
    icon: <Clock className="w-6 h-6 text-pink-600" />,
    color: "border-pink-200"
  },
  
  {
    id: "13",
    title: "Policy Updates",
    desc: "PriyaRang Academy reserves the right to modify or update policies when necessary for operational excellence.",
    icon: <RefreshCcw className="w-6 h-6 text-pink-600" />,
    color: "border-pink-200"
  },
 {
  id: "14",
  title: "Class Continuity Policy",
  desc: "Please provide 1 month prior notice for discontinuing classes, as we need time to fill the slot. If you confirm rejoining after a break, kindly resume on the promised date without delay.",
  icon: <Scale className="w-6 h-6 text-teal-600" />,
  color: "border-teal-200"
},
];

export default function PolicyPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] pt-42 pb-20 font-sans">
      <div className="container mx-auto px-6 max-w-7xl">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 bg-blue-50 text-[#2563EB] px-5 py-2 rounded-full border-2 border-blue-100 mb-6"
          >
            <ShieldCheck size={16} />
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">Academy Standards</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-[900] text-slate-900 leading-none mb-6 tracking-tighter"
          >
            Our <span className="text-blue-600">Policies</span><span className="text-amber-500">.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-500 font-bold"
          >
            Clear communication and fair guidelines ensure that every student has the best possible environment to master chess.
          </motion.p>
        </div>

        {/* Operational Policies Grid */}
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
              <div className={`h-full bg-white p-8 rounded-[2.5rem] border-b-8 border-r-4 border-slate-200 ${policy.color} hover:translate-y-[-5px] transition-all duration-300 shadow-sm`}>
                <div className="flex items-start justify-between mb-6">
                  <div className="p-4 bg-slate-50 rounded-2xl group-hover:bg-white group-hover:shadow-md transition-all">
                    {policy.icon}
                  </div>
                  <span className="text-3xl font-black text-slate-100 group-hover:text-slate-200 transition-colors">
                    {policy.id}
                  </span>
                </div>
                
                <h3 className="text-xl font-black text-slate-900 mb-4 uppercase tracking-tight">
                  {policy.title}
                </h3>
                
                <p className="text-slate-500 font-bold leading-relaxed text-sm">
                  {policy.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* --- PRIVACY POLICY SECTION --- */}
        <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-32 bg-white rounded-[3rem] shadow-xl border border-slate-100 overflow-hidden"
        >
            <div className="bg-slate-900 p-8 md:p-12 text-white flex flex-col md:flex-row justify-between items-center gap-6">
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <Lock className="text-blue-400" size={24} />
                        <h2 className="text-3xl font-black uppercase tracking-tighter">Privacy Policy</h2>
                    </div>
                    <p className="text-slate-400 text-xs font-black uppercase tracking-widest">Last Updated: March 2026</p>
                </div>
                <div className="px-6 py-3 bg-white/10 backdrop-blur-md rounded-2xl border border-white/10">
                    <p className="text-sm font-bold text-blue-200">Secure Data Protocol v2.0</p>
                </div>
            </div>

            <div className="p-8 md:p-16 grid md:grid-cols-2 gap-12">
                <div className="space-y-10">
                    <div>
                        <div className="flex items-center gap-3 mb-4">
                            <Eye className="text-blue-600" size={20} />
                            <h4 className="font-black text-slate-900 uppercase text-sm tracking-widest">1. Information We Collect</h4>
                        </div>
                        <p className="text-slate-600 font-bold text-sm leading-relaxed mb-4">
                            We collect Parent/Guardian names, Student details (Name, Age), contact information (Email/Phone), and demo requests.
                        </p>
                        <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-2">
                            <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest">• Submitted via contact forms</p>
                            <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest">• Class registration details</p>
                        </div>
                    </div>

                    <div>
                        <div className="flex items-center gap-3 mb-4">
                            <RefreshCcw className="text-blue-600" size={20} />
                            <h4 className="font-black text-slate-900 uppercase text-sm tracking-widest">2. How We Use Data</h4>
                        </div>
                        <p className="text-slate-600 font-bold text-sm leading-relaxed">
                            Data is exclusively used to respond to inquiries, manage batch scheduling, maintain student records, and communicate academy updates.
                        </p>
                    </div>

                    <div>
                        <div className="flex items-center gap-3 mb-4">
                            <ShieldCheck className="text-blue-600" size={20} />
                            <h4 className="font-black text-slate-900 uppercase text-sm tracking-widest">3. Children's Privacy</h4>
                        </div>
                        <p className="text-slate-600 font-bold text-sm leading-relaxed">
                            Our services are intended for children, but all personal information MUST be provided by parents or guardians. We do not collect data directly from children.
                        </p>
                    </div>
                </div>

                <div className="space-y-10">
                    <div>
                        <div className="flex items-center gap-3 mb-4">
                            <Scale className="text-blue-600" size={20} />
                            <h4 className="font-black text-slate-900 uppercase text-sm tracking-widest">4. Data Sharing & Tools</h4>
                        </div>
                        <p className="text-slate-600 font-bold text-sm leading-relaxed">
                            We **DO NOT** sell or rent your data. Information is only shared with essential operational tools (Email/Learning platforms) under strict confidentiality.
                        </p>
                    </div>

                    <div>
                        <div className="flex items-center gap-3 mb-4">
                            <Mail className="text-blue-600" size={20} />
                            <h4 className="font-black text-slate-900 uppercase text-sm tracking-widest">5. Contact & Consent</h4>
                        </div>
                        <p className="text-slate-600 font-bold text-sm leading-relaxed mb-6">
                            By using our website, you agree to these standards. For any privacy concerns, please contact our support desk immediately.
                        </p>
                        <Link href="/contact">
                            <button className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl font-black uppercase text-xs tracking-widest hover:bg-slate-900 transition-all shadow-lg shadow-blue-200">
                                Contact Privacy Officer <FileText size={14} />
                            </button>
                        </Link>
                    </div>
                </div>
            </div>
        </motion.div>

        {/* Footer Support CTA */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-20 p-10 md:p-16 bg-slate-900 rounded-[3rem] text-center text-white relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-10 opacity-10">
            <Trophy size={120} />
          </div>
          
          <h4 className="text-3xl md:text-5xl font-black mb-6 tracking-tighter">Need more <span className="text-blue-400">clarity?</span></h4>
          <p className="text-slate-400 font-bold max-w-xl mx-auto mb-10 text-lg">
            Our mission is a transparent and thriving chess community. Reach out if you have specific questions about batches or coaching.
          </p>
          <Link href="/contact">
            <button className="bg-blue-600 text-white px-10 py-5 rounded-2xl font-black uppercase tracking-[0.2em] hover:bg-white hover:text-slate-900 transition-all shadow-2xl">
                Get in touch
            </button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}