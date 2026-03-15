"use client";

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Trophy, BookOpen, X, Star, Zap } from 'lucide-react';

// const courses = [
//   {
//     title: "Basic",
//     level: "Level 1",
//     subtitle: "Building Focus & Awareness Through Chess",
//     image: "/pawn.png",
//     theme: {
//       bg: "bg-[#FFFFFF]", text: "text-[#2563EB]", btn: "bg-[#2563EB]", btnShadow: "shadow-[0_6px_0_#1E40AF]", accent: "bg-[#2563EB]/10", border: "border-[#2563EB]", halo: "from-[#2563EB]/20"
//     },
//     points: [
//       "Introduction to Chess", "Rules & Language of Chess", "Notations", 
//       "Mini Games on the Chessboard", "Fundamental Skill Training", "Profit & Loss", 
//       "Counting in Chess", "Concepts Through Fun Activities"
//     ],
//     months: [
//       { name: "Month 1", topics: ["Introduction to Chess, Pieces & Board.", "Piece Moves, Capture & Attack.", "Fundamental Skill Training.", "Piece Values & Notations.", "Mini Games on the Chessboard.", "Profit & Loss.", "Counting on the Chessboard.", "Activities on the Chessboard"] },
//       { name: "Month 2", topics: ["Check & Checkmate.", "Stalemate.", "Fundamental Checkmate Process", "Tactical Vision.", "Fundamental Tactical Concepts - Day 1.", "Fundamental Tactical Concepts - Day 2.", "Fundamental Tactical Concepts - Day 3.", "Fundamental Tactical Concepts - Day 4."] },
//       { name: "Month 3", topics: ["Puzzle Race.", "Tactical Drawing Concepts.", "Promotion.", "Passed Pawn.", "En-passant.", "Castling.", "Save a Piece.", "Draws in chess."] }
//     ]
//   },
//   {
//     title: "Beginner",
//     level: "Level 2",
//     subtitle: "Mastering Opening Principles & Basic Tactics",
//     image: "/knight.png",
//     theme: {
//       bg: "bg-[#FFFFFF]", text: "text-[#D97706]", btn: "bg-[#F59E0B]", btnShadow: "shadow-[0_6px_0_#B45309]", accent: "bg-[#F59E0B]/10", border: "border-[#F59E0B]", halo: "from-[#F59E0B]/20"
//     },
//     points: [
//       "Phases of a Chessgame", "Opening Strategy", "Fastest Checkmates", "First Game Preparation", "Beginner Thinking Process",
//       "Positional Understanding", "Fundamental Endgame Concepts", "Tactical Awareness"
//     ],
//     months: [
//       { name: "Month 1", topics: ["Phases of a Chessgame.", "Opening Strategy & Golden rules.", "Fastest Checkmates.", "King Safety & Handling Checks.", "First Game & Weekly Tournament Preparation.", "Fundamental Endgame Concepts - Day 1.", "Fundamental Endgame Concepts - Day 2.", "Fundamental Endgame Concepts - Day 3."] },
//       { name: "Month 2", topics: ["Box Mate Process.", "Positional Features - Day 1.", "Positional Features - Day 2.", "Positional Features - Day 3.", "Fundamental Positional Concepts - Day 1.", "Fundamental Positional Concepts - Day 2.", "Fundamental Positional Concepts - Day 3.", "Active & Passive Defense."] },
//       { name: "Month 3", topics: ["Tactical Concepts - Day 1", "Tactical Concepts - Day 2", "Tactical Concepts - Day 3", "Tactical Concepts - Day 4", "Tactical Concepts - Day 5", "Tactical Concepts - Day 6", "Tactical Concepts - Day 7", "Tactical Concepts - Day 8"] },
//       { name: "Month 4", topics: ["Tactical Concepts - Day 9", "Tactical Concepts - Day 10", "Tactical Concepts - Day 11", "Tactical Concepts - Day 12", "Tactical Concepts - Day 13", "Tactical Concepts - Day 14", "Tactical Concepts - Day 15", "Tactical Concepts - Day 16"] },
//       { name: "Month 5", topics: ["Tactical Concepts - Day 17", "Tactical Concepts - Day 18", "Tactical Concepts - Day 19", "Tactical Concepts - Day 20", "Tactical Concepts - Day 21", "Tactical Concepts - Day 22", "Tactical Concepts - Day 23", "Tactical Concepts - Day 24"] },
//       { name: "Month 6", topics: ["Defending Against Tactics - Day 1.", "Defending Against Tactics - Day 2.", "Defending Against Checkmate - Day 1", "Defending Against Checkmate - Day 2", "Tricky Mate in One Puzzles.", "Easy Mate in Two Puzzles.", "Sacrifice to Checkmate.", "Thinking - Look for a Better Move."] }
//     ]
//   },
//   {
//     title: "Novice",
//     level: "Level 3",
//     subtitle: "Developing Pattern Recognition & Visualization",
//     image: "/bishop.png",
//     theme: {
//       bg: "bg-[#FFFFFF]", text: "text-[#16A34A]", btn: "bg-[#10B981]", btnShadow: "shadow-[0_6px_0_#047857]", accent: "bg-[#10B981]/10", border: "border-[#10B981]", halo: "from-[#10B981]/20"
//     },
//     points: [
//       "Advanced Chess Principles", "Checkmate Patterns Training", "Tactical Patterns Training", "Visualization Training", "Blindfold Training", "Right Capture", "Defending in Endgames", "Thinking - Overlook Moves"
//     ],
//     months: [
//       { name: "Month 1", topics: ["Advanced Opening/Middle/Endgame Principles.", "Checkmate Patterns Training - Day 1", "Checkmate Patterns Training - Day 2", "Checkmate Patterns Training - Day 3", "Checkmate Patterns Training - Day 4", "Checkmate Patterns Training - Day 5", "Checkmate Patterns Training - Day 6", "Checkmate Patterns Training - Day 7"] },
//       { name: "Month 2", topics: ["Checkmate Patterns Training - Day 8", "Checkmate Patterns Training - Day 9", "Checkmate Patterns Training - Day 10", "Checkmate Patterns Training - Day 11", "Checkmate Patterns Training - Day 12", "Checkmate Patterns Training - Day 13", "Checkmate Patterns Training - Day 14", "Checkmate Patterns Training - Day 15"] },
//       { name: "Month 3", topics: ["Checkmate Patterns Training - Day 16", "Checkmate Patterns Training - Day 17", "Checkmate Patterns Training - Day 18", "Checkmate Patterns Training - Day 19", "Checkmate Patterns Training - Day 20", "Checkmate Patterns Training - Day 21", "Checkmate Patterns Training - Day 22", "Checkmate Patterns Training - Day 23"] },
//       { name: "Month 4", topics: ["Checkmate Patterns Training - Day 24", "Checkmate Patterns Training - Day 25", "Checkmate Patterns Training - Day 26", "Checkmate Patterns Training - Day 27", "Checkmate Patterns Training - Day 28", "Checkmate Patterns Training - Day 29", "Checkmate Patterns Training - Day 30", "Checkmate Patterns Training - Day 31"] },
//       { name: "Month 5", topics: ["Checkmate Patterns Training - Day 32", "Checkmate Patterns Training - Day 33", "Checkmate Patterns Training - Day 34", "Checkmate Patterns Training - Day 35", "Checkmate Patterns Training - Day 36", "Checkmate Patterns Training - Day 37", "Tactical Patterns Training - Day 1", "Tactical Patterns Training - Day 2"] },
//       { name: "Month 6", topics: ["Tactical Patterns Training - Day 3", "Tactical Patterns Training - Day 4", "Tactical Patterns Training - Day 5", "Visualization Training", "Blindfold Training", "Right Capture.", "Defending in Endgames.", "Thinking - Overlooking Moves."] }
//     ]
//   },
//   {
//     title: "Transitional",
//     level: "Level 4",
//     subtitle: "Bridging Tactics with Strategic Positional Planning",
//     image: "/rukh.png",
//     theme: {
//       bg: "bg-[#FFFFFF]", text: "text-[#7C3AED]", btn: "bg-[#8B5CF6]", btnShadow: "shadow-[0_6px_0_#6D28D9]", accent: "bg-[#8B5CF6]/10", border: "border-[#7C3AED]", halo: "from-[#7C3AED]/20"
//     },
//     points: [
//       "Universal Opening Theories", "Fundamental Endgame Strategies", "Positional Play & Micro Plans", "Thinking - Beyond Forcing Moves", "Setting Up Tactics", "Easy Combinations", "Psychology in Chess", "Playing from Positions"
//     ],
//     months: [
//       { name: "Month 1", topics: ["Universal Opening Theory - Day 1.", "Universal Opening Theory - Day 2.", "Fundamental Endgame Strategies - Day 1.", "Fundamental Endgame Strategies - Day 2.", "Fundamental Endgame Strategies - Day 3.", "Fundamental Endgame Strategies - Day 4.", "Fundamental Endgame Strategies - Day 5.", "Fundamental Endgame Strategies - Day 6."] },
//       { name: "Month 2", topics: ["Fundamental Endgame Strategies - Day 7.", "Fundamental Endgame Strategies - Day 8.", "Fundamental Endgame Strategies - Day 9.", "Fundamental Endgame Strategies - Day 10.", "Fundamental Endgame Strategies - Day 11.", "Fundamental Endgame Strategies - Day 12.", "Fundamental Endgame Strategies - Day 13.", "Fundamental Endgame Strategies - Day 14."] },
//       { name: "Month 3", topics: ["Positional Play - Day 1.", "Positional Play - Day 2.", "Positional Play - Day 3.", "Positional Play - Day 4.", "Positional Play - Day 5.", "Positional Play - Day 6.", "Setting up Tactics - Day 1.", "Setting up Tactics - Day 2."] },
//       { name: "Month 4", topics: ["Setting up Tactics - Day 3.", "Setting up Tactics - Day 4", "Setting up Tactics - Day 5", "Setting up Tactics - Day 6", "Setting up Tactics - Day 7.", "Setting up Tactics - Day 8.", "Setting up Tactics - Day 9.", "Setting up Tactics - Day 10."] },
//       { name: "Month 5", topics: ["Setting up Tactics - Day 11.", "Setting up Tactics - Day 12.", "Micro Plans - Day 1.", "Micro Plans - Day 2.", "Micro Plans - Day 3.", "Micro Plans - Day 4.", "Micro Plans - Day 5.", "Micro Plans - Day 6."] },
//       { name: "Month 6", topics: ["Micro Plans - Day 7", "Micro Plans - Day 8", "Psychology of Defense.", "Thinking - Beyond Forcing Moves.", "Visulization Training.", "Mate in 2 Puzzles.", "Easy Combinations.", "Playing from Positions."] }
//     ]
//   },
//   {
//     title: "Intermediate",
//     level: "Level 5",
//     subtitle: "Evaluation of Positions & Refining Middlegame Strategy",
//     image: "/queen.png",
//     theme: {
//       bg: "bg-[#FFFFFF]", text: "text-[#EC4899]", btn: "bg-[#F472B6]", btnShadow: "shadow-[0_6px_0_#BE185D]", accent: "bg-[#F472B6]/10", border: "border-[#F472B6]", halo: "from-[#F472B6]/20"
//     },
//     points: [
//       "Easy Opening Theories", "Opening Traps & Gambits", "Intermediate Tactics", "Endgame Strategies", "Positional Play & Mini Plans", "Middlegame Strategies", "Evaluation & Planning", "Famous GM Games"
//     ],
//     months: [
//       { name: "Month 1", topics: ["Opening Theories - Day 1.", "Opening Theories - Day 2.", "Opening Traps - Day 1.", "Opening Traps - Day 2.", "Gambits - Day 1.", "Gambits - Day 2.", "Gambits - Day 3.", "Gambits - Day 4."] },
//       { name: "Month 2", topics: ["Endgame Strategies - Day 1.", "Endgame Strategies - Day 2.", "Endgame Strategies - Day 3.", "Endgame Strategies - Day 4.", "Micro Plans - Day 1.", "Micro Plans - Day 2.", "Micro Plans - Day 3.", "Micro Plans - Day 4."] },
//       { name: "Month 3", topics: ["Setting up Tactics - Day 1.", "Setting up Tactics - Day 2", "Setting up Tactics - Day 3", "Setting up Tactics - Day 4", "Setting up Tactics - Day 5.", "Setting up Tactics - Day 6.", "Setting up Tactics - Day 7.", "Setting up Tactics - Day 8."] },
//       { name: "Month 4", topics: ["Setting up Tactics - Day 9.", "Setting up Tactics - Day 10.", "Setting up Tactics - Day 11.", "Setting up Tactics - Day 12.", "Mini Plans - Day 1.", "Mini Plans - Day 2.", "Mini Plans - Day 3.", "Mini Plans - Day 4."] },
//       { name: "Month 5", topics: ["Mini Plans - Day 5.", "Mini Plans - Day 6.", "Mini Plans - Day 7.", "Mini Plans - Day 8.", "Mini Plans - Day 9.", "Mini Plans - Day 10.", "Mini Plans - Day 11.", "Mini Plans - Day 12."] },
//       { name: "Month 6", topics: ["Evaluation - Day 1", "Evaluation - Day 2", "Planning - Day 1.", "Planning - Day 2.", "GM Games - Day 1.", "GM Games - Day 2.", "GM Games - Day 3.", "Playing from Positions."] }
//     ]
//   },
//   {
//     title: "Advanced",
//     level: "Level 6",
//     subtitle: "High-level Technique & Strategic Patience Training",
//     image: "/king.png",
//     theme: {
//       bg: "bg-[#FFFFFF]", text: "text-[#6366F1]", btn: "bg-[#6366F1]", btnShadow: "shadow-[0_6px_0_#4338CA]", accent: "bg-[#6366F1]/10", border: "border-[#6366F1]", halo: "from-[#6366F1]/20"
//     },
//     points: [
//       "Named Endgame Positions", "Advanced Tactics", "Advanced Combinations", "Advanced Patterns Training", "Advanced Positional Play", "Technique", "Principles of Complex Endgame Play", "Mini Plans", "Playing from Positions"
//     ],
//     months: [
//       { name: "Month 1", topics: ["Named Endgame Positions - Day 1.", "Named Endgame Positions - Day 2.", "Named Endgame Positions - Day 3.", "Named Endgame Positions - Day 4.", "Named Endgame Positions - Day 5.", "Named Endgame Positions - Day 6.", "Named Endgame Positions - Day 7.", "Principle of Two Weaknesses."] },
//       { name: "Month 2", topics: ["Advanced Tactics - Day 1.", "Advanced Tactics - Day 2.", "Advanced Tactics - Day 3.", "Advanced Tactics - Day 4.", "Mini Plans.", "Technique.", "Advanced Combinations.", "Advanced Positional Play."] },
//       { name: "Month 3", topics: ["Advanced Patterns Training - Day 1.", "Advanced Patterns Training - Day 2.", "Advanced Patterns Training - Day 3.", "Advanced Patterns Training - Day 4.", "Advanced Patterns Training - Day 5.", "Advanced Patterns Training - Day 6.", "Advanced Patterns Training - Day 7.", "Advanced Patterns Training - Day 8."] },
//       { name: "Month 4", topics: ["Advanced Patterns Training - Day 9.", "Advanced Patterns Training - Day 10.", "Advanced Patterns Training - Day 11.", "Advanced Patterns Training - Day 12.", "Advanced Patterns Training - Day 13.", "Advanced Patterns Training - Day 14.", "Advanced Patterns Training - Day 15.", "Advanced Patterns Training - Day 16."] },
//       { name: "Month 5", topics: ["Advanced Patterns Training - Day 17.", "Advanced Patterns Training - Day 18.", "Advanced Patterns Training - Day 19.", "Advanced Patterns Training - Day 20.", "Advanced Patterns Training - Day 21.", "Advanced Patterns Training - Day 22.", "Advanced Patterns Training - Day 23.", "Advanced Patterns Training - Day 24."] },
//       { name: "Month 6", topics: ["Advanced Patterns Training - Day 25.", "Advanced Patterns Training - Day 26.", "Advanced Patterns Training - Day 27.", "Advanced Patterns Training - Day 28.", "Advanced Patterns Training - Day 29.", "Advanced Patterns Training - Day 30.", "Playing from Positions - Day 1.", "Playing from Positions - Day 2."] }
//     ]
//   },
//   {
//     title: "Expert",
//     level: "Level 7",
//     subtitle: "Deep Calculation & Professional Psychological Preparation",
//     image: "/expert-pro.png",
//     theme: {
//       bg: "bg-[#FFFFFF]", text: "text-[#0891B2]", btn: "bg-[#22D3EE]", btnShadow: "shadow-[0_6px_0_#0E7490]", accent: "bg-[#22D3EE]/10", border: "border-[#0891B2]", halo: "from-[#22D3EE]/20"
//     },
//     points: [
//       "Deep Calculation & Visualization", "Dynamic vs Static Evaluation", "Advanced Positional Play", "Pawn Structure Mastery", "Complex Tactical Combinations", "Advanced Endgame Technique", "Opening Depth Preparation", "Practical Decision Making & Tournament Skills"
//     ],
//     months: [
//       { name: "Month 1", topics: ["Candidate Move Selection in Complex Positions.", "Multi-Branch Calculation.", "Deep Calculation in Quiet Positions.", "Long Variation Visualization (6–8 Moves Ahead).", "Evaluating Final Positions After Calculation.", "Calculation Under Time Pressure.", "Static Advantages vs Dynamic Compensation.", "Evaluating Imbalances in Complex Positions."] },
//       { name: "Month 2", topics: ["Initiative vs Material Decisions.", "When to Transform Dynamic Advantage into Static Advantage.", "Risk Assessment in Sharp Positions.", "Practical Evaluation During Calculation.", "Prophylactic Thinking in Strategic Positions.", "Improving the Worst Placed Piece", "Strategic Maneuvering in Closed Positions.", "Control of Key Squares & Outposts."] },
//       { name: "Month 3", topics: ["Strategic Exchanges & Piece Transformation.", "Long-Term Positional Planning.", "Identifying Pawn Structure Types.", "Strategic Pawn Break Planning.", "Weak Squares Created by Pawn Structures.", "Pawn Majorities & Minority Attack Concepts.", "Passed Pawn Creation & Blockade Strategy", "Transforming Pawn Structures for Advantage."] },
//       { name: "Month 4", topics: ["Multi-Move Combination Calculation.", "Intermediate Moves (Zwischenzug) in Complex Positions.", "Deflection & Decoy in Advanced Combinations.", "Removing the Key Defender.", "Tactical Motifs in Strategic Positions.", "Combining Multiple Tactical Ideas in One Attack", "Advanced King & Pawn Endgame Concepts.", "Rook Endgame Activity & Counterplay."] },
//       { name: "Month 5", topics: ["Minor Piece Endgame Strategy.", "Converting Small Advantages in Endgames.", "Defensive Endgame Techniques.", "Transition from Middlegame to Favorable Endgame.", "Move Order Nuances & Transpositions.", "Understanding Deep Opening Plans.", "Preparing Surprise Lines.", "Identifying Typical Middlegame Structures from Openings."] },
//       { name: "Month 6", topics: ["Punishing Opponent Opening Inaccuracies.", "Building a Personal Opening Repertoire.", "Time Management in Complex Positions.", "Playing with Initiative Under Time Pressure.", "Handling Winning Positions Without Errors.", "Defending Difficult Positions Practically.", "Decision Making in Tournament Games.", "Post-Game Self Analysis & Improvement."] }
//     ]
//   },
//   {
//     title: "Master",
//     level: "Level 8",
//     subtitle: "Mastery of Dynamic Imbalances & Elite Preparation",
//     image: "/grandmaster.png",
//     theme: {
//       bg: "bg-[#FFFFFF]", text: "text-[#B45309]", btn: "bg-[#FBBF24]", btnShadow: "shadow-[0_6px_0_#B45309]", accent: "bg-[#FBBF24]/10", border: "border-[#B45309]", halo: "from-[#FBBF24]/20"
//     },
//     points: [
//       "Advanced Calculation Training", "Strategic Imbalance Mastery", "Advanced Piece Coordination", "Modern Opening Preparation", "Endgame Precision & Tablebase Thinking", "Practical Tournament Strategy", "Game Analysis & Chess Research", "Professional Chess Thinking"
//     ],
//     months: [
//       { name: "Month 1", topics: ["Calculation Discipline in Extremely Complex Positions.", "Handling Multiple Critical Variations.", "Deep Forcing Sequence Analysis.", "Calculation in Strategic Sacrifice Positions.", "Accuracy in Long Tactical Lines.", "Calculation with Limited Time.", "Recognizing Hidden Resources.", "Eliminating Calculation Bias."] },
//       { name: "Month 2", topics: ["Training Calculation Stamina.", "Understanding Material Imbalances.", "Playing with Exchange Advantage or Deficit.", "Piece vs Pawn Imbalances.", "Quality Sacrifice Concepts.", "Playing with Opposite Advantages.", "Dynamic Compensation Understanding.", "Transforming Imbalances into Winning Chances."] },
//       { name: "Month 3", topics: ["Strategic Risk Evaluation.", "Master-Level Positional Judgment.", "Harmonizing Piece Activity.", "Centralization Principles in Master Play.", "Domination of Opponent Pieces.", "Piece Restriction Strategies.", "Maximum Piece Efficiency.", "Strategic Piece Re-routing."] },
//       { name: "Month 4", topics: ["Building Ideal Piece Setups.", "Long-Term Piece Coordination Plans.", "Piece Activity vs Material Decisions.", "Database-Based Opening Research.", "Engine-Assisted Opening Analysis.", "Finding Opening Novelties.", "Anti-Preparation Strategies.", "Deep Preparation for Mainline Openings."] },
//       { name: "Month 5", topics: ["Psychological Opening Choices.", "Preparing Opponent-Specific Lines.", "Understanding Modern Opening Trends.", "Managing Opening Repertoires.", "Advanced Endgame Calculation.", "Tablebase Concepts in Practical Play.", "Complex Multi-Piece Endgames.", "Zugzwang in Advanced Endgames."] },
//       { name: "Month 6", topics: ["Fortress Construction & Breaking.", "Precision in Winning Difficult Endgames.", "Resourceful Defensive Endgames.", "Converting Minimal Advantages.", "Endgame Study Training.", "Tournament Preparation Systems.", "Energy & Focus Management.", "Playing Different Opponent Styles."] },
//       { name: "Month 7", topics: ["Match Strategy in Long Events.", "Handling Critical Tournament Moments.", "Practical Risk Decisions.", "Clock Pressure Strategy.", "Psychological Resilience in Competition.", "Learning from Tournament Performance.", "Deep Game Annotation Techniques.", "Engine vs Human Evaluation Differences."] },
//       { name: "Month 8", topics: ["Identifying Critical Moments in Games.", "Building Personal Pattern Databases.", "Understanding Strategic Turning Points.", "Learning from Classical Master Games.", "Analyzing Modern Super-GM Games.", "Extracting Lessons from Losses.", "Developing Analytical Discipline.", "Master-Level Decision Framework."] },
//       { name: "Month 9", topics: ["Evaluating Critical Positions Accurately.", "Balancing Calculation & Intuition.", "Long-Term Strategic Vision.", "Practical Simplification Decisions.", "Playing for Maximum Winning Chances.", "Avoiding Over-Calculation Errors.", "Practical Defense Against Strong Opponents.", "Building a Professional Chess Mindset."] }
//     ]
//   }
// ];

const courses = [
  {
    title: "Basic",
    level: "Level 1",
    subtitle: "Building Focus & Awareness Through Chess - (24 Classes)",
    image: "/pawn.png",
    theme: {
      bg: "bg-[#FFFFFF]", text: "text-[#2563EB]", btn: "bg-[#2563EB]", btnShadow: "shadow-[0_6px_0_#1E40AF]", accent: "bg-[#2563EB]/10", border: "border-[#2563EB]", halo: "from-[#2563EB]/20"
    },
    points: [
      "Introduction to Chess", "Rules & Language of Chess", "Notations", 
      "Mini Games on the Chessboard", "Fundamental Skill Training", "Profit & Loss", 
      "Counting in Chess", "Fun Activities for Chess Basics"
    ],
    months: [
      { name: "Month 1", topics: ["Introduction to Chess, Pieces & Board.", "Piece Moves, Capture & Attack.", "Fundamental Skill Training.", "Piece Values & Notations.", "Mini Games on the Chessboard.", "Profit & Loss.", "Counting on the Chessboard.", "Activities on the Chessboard"] },
      { name: "Month 2", topics: ["Check & Checkmate.", "Stalemate.", "Fundamental Checkmate Processes.", "Tactical Vision.", "Fundamental Tactical Concepts - Day 1.", "Fundamental Tactical Concepts - Day 2.", "Fundamental Tactical Concepts - Day 3.", "Fundamental Tactical Concepts - Day 4."] },
      { name: "Month 3", topics: ["Puzzle Race.", "Tactical Drawing Concepts.", "Promotion.", "Passed Pawn.", "En-passant.", "Castling.", "Save a Piece.", "Draws in Chess."] }
    ]
  },
  {
    title: "Beginner",
    level: "Level 2",
    subtitle: "Mastering Opening Principles & Beginner Tactics - (48 Classes)",
    image: "/knight.png",
    theme: {
      bg: "bg-[#FFFFFF]", text: "text-[#D97706]", btn: "bg-[#F59E0B]", btnShadow: "shadow-[0_6px_0_#B45309]", accent: "bg-[#F59E0B]/10", border: "border-[#F59E0B]", halo: "from-[#F59E0B]/20"
    },
    points: [
      "Phases of a Chessgame", "Opening Strategy", "Fastest Checkmates", "First Game Preparation", "Beginner Thinking Process",
      "Positional Understanding", "Fundamental Endgame Concepts", "Tactical Awareness"
    ],
    months: [
      { name: "Month 1", topics: ["Phases of a Chessgame.", "Opening Strategy & Golden rules.", "Fastest Checkmates.", "King Safety & Handling Checks.", "First Game & Weekly Tournament Preparation.", "Fundamental Endgame Concepts - Day 1.", "Fundamental Endgame Concepts - Day 2.", "Fundamental Endgame Concepts - Day 3."] },
      { name: "Month 2", topics: ["Box Mate Process.", "Positional Features - Day 1.", "Positional Features - Day 2.", "Positional Features - Day 3.", "Fundamental Positional Concepts - Day 1.", "Fundamental Positional Concepts - Day 2.", "Fundamental Positional Concepts - Day 3.", "Active & Passive Defense."] },
      { name: "Month 3", topics: ["Tactical Concepts - Day 1.", "Tactical Concepts - Day 2.", "Tactical Concepts - Day 3.", "Tactical Concepts - Day 4.", "Tactical Concepts - Day 5.", "Tactical Concepts - Day 6.", "Tactical Concepts - Day 7.", "Tactical Concepts - Day 8."] },
      { name: "Month 4", topics: ["Tactical Concepts - Day 9.", "Tactical Concepts - Day 10.", "Tactical Concepts - Day 11.", "Tactical Concepts - Day 12.", "Tactical Concepts - Day 13.", "Tactical Concepts - Day 14.", "Tactical Concepts - Day 15.", "Tactical Concepts - Day 16."] },
      { name: "Month 5", topics: ["Tactical Concepts - Day 17.", "Tactical Concepts - Day 18.", "Tactical Concepts - Day 19.", "Tactical Concepts - Day 20.", "Tactical Concepts - Day 21.", "Tactical Concepts - Day 22.", "Tactical Concepts - Day 23.", "Tactical Concepts - Day 24."] },
      { name: "Month 6", topics: ["Defending Against Tactics - Day 1.", "Defending Against Tactics - Day 2.", "Defending Against Checkmate - Day 1.", "Defending Against Checkmate - Day 2.", "Tricky Mate in One Puzzles.", "Easy Mate in Two Puzzles.", "Sacrifice to Checkmate.", "Thinking - Look for a Better Move."] }
    ]
  },
  {
    title: "Novice",
    level: "Level 3",
    subtitle: "Developing Pattern Recognition & Visualization - (48 Classes)",
    image: "/bishop.png",
    theme: {
      bg: "bg-[#FFFFFF]", text: "text-[#16A34A]", btn: "bg-[#10B981]", btnShadow: "shadow-[0_6px_0_#047857]", accent: "bg-[#10B981]/10", border: "border-[#10B981]", halo: "from-[#10B981]/20"
    },
    points: [
      "Advanced Chess Principles", "Checkmate Patterns Training", "Tactical Patterns Training", "Visualization Training", "Blindfold Training", "Right Capture", "Defending in Endgames", "Thinking - Overlooking Moves"
    ],
    months: [
      { name: "Month 1", topics: ["Advanced Opening/Middle/Endgame Principles.", "Checkmate Patterns Training - Day 1.", "Checkmate Patterns Training - Day 2.", "Checkmate Patterns Training - Day 3.", "Checkmate Patterns Training - Day 4.", "Checkmate Patterns Training - Day 5.", "Checkmate Patterns Training - Day 6.", "Checkmate Patterns Training - Day 7."] },
      { name: "Month 2", topics: ["Checkmate Patterns Training - Day 8.", "Checkmate Patterns Training - Day 9.", "Checkmate Patterns Training - Day 10.", "Checkmate Patterns Training - Day 11.", "Checkmate Patterns Training - Day 12.", "Checkmate Patterns Training - Day 13.", "Checkmate Patterns Training - Day 14.", "Checkmate Patterns Training - Day 15."] },
      { name: "Month 3", topics: ["Checkmate Patterns Training - Day 16.", "Checkmate Patterns Training - Day 17.", "Checkmate Patterns Training - Day 18.", "Checkmate Patterns Training - Day 19.", "Checkmate Patterns Training - Day 20.", "Checkmate Patterns Training - Day 21.", "Checkmate Patterns Training - Day 22.", "Checkmate Patterns Training - Day 23."] },
      { name: "Month 4", topics: ["Checkmate Patterns Training - Day 24.", "Checkmate Patterns Training - Day 25.", "Checkmate Patterns Training - Day 26.", "Checkmate Patterns Training - Day 27.", "Checkmate Patterns Training - Day 28.", "Checkmate Patterns Training - Day 29.", "Checkmate Patterns Training - Day 30.", "Checkmate Patterns Training - Day 31."] },
      { name: "Month 5", topics: ["Checkmate Patterns Training - Day 32.", "Checkmate Patterns Training - Day 33.", "Checkmate Patterns Training - Day 34.", "Checkmate Patterns Training - Day 35.", "Checkmate Patterns Training - Day 36.", "Checkmate Patterns Training - Day 37.", "Tactical Patterns Training - Day 1.", "Tactical Patterns Training - Day 2."] },
      { name: "Month 6", topics: ["Tactical Patterns Training - Day 3.", "Tactical Patterns Training - Day 4.", "Tactical Patterns Training - Day 5.", "Visualization Training.", "Blindfold Training.", "Right Capture.", "Defending in Endgames.", "Thinking - Overlooking Moves."] }
    ]
  },
  {
    title: "Transitional",
    level: "Level 4",
    subtitle: "Bridging Tactics with Strategic Positional Planning - (48 Classes)",
    image: "/rukh.png",
    theme: {
      bg: "bg-[#FFFFFF]", text: "text-[#7C3AED]", btn: "bg-[#8B5CF6]", btnShadow: "shadow-[0_6px_0_#6D28D9]", accent: "bg-[#8B5CF6]/10", border: "border-[#7C3AED]", halo: "from-[#7C3AED]/20"
    },
    points: [
      "Universal Opening Theories", "Fundamental Endgame Strategies", "Positional Play & Micro Plans", "Thinking - Beyond Forcing Moves", "Setting Up Tactics", "Easy Combinations", "Psychology in Chess", "Playing from Positions"
    ],
    months: [
      { name: "Month 1", topics: ["Universal Opening Theory - Day 1.", "Universal Opening Theory - Day 2.", "Fundamental Endgame Strategies - Day 1.", "Fundamental Endgame Strategies - Day 2.", "Fundamental Endgame Strategies - Day 3.", "Fundamental Endgame Strategies - Day 4.", "Fundamental Endgame Strategies - Day 5.", "Fundamental Endgame Strategies - Day 6."] },
      { name: "Month 2", topics: ["Fundamental Endgame Strategies - Day 7.", "Fundamental Endgame Strategies - Day 8.", "Fundamental Endgame Strategies - Day 9.", "Fundamental Endgame Strategies - Day 10.", "Fundamental Endgame Strategies - Day 11.", "Fundamental Endgame Strategies - Day 12.", "Fundamental Endgame Strategies - Day 13.", "Fundamental Endgame Strategies - Day 14."] },
      { name: "Month 3", topics: ["Positional Play - Day 1.", "Positional Play - Day 2.", "Positional Play - Day 3.", "Positional Play - Day 4.", "Positional Play - Day 5.", "Positional Play - Day 6.", "Setting up Tactics - Day 1.", "Setting up Tactics - Day 2."] },
      { name: "Month 4", topics: ["Setting up Tactics - Day 3.", "Setting up Tactics - Day 4", "Setting up Tactics - Day 5", "Setting up Tactics - Day 6", "Setting up Tactics - Day 7.", "Setting up Tactics - Day 8.", "Setting up Tactics - Day 9.", "Setting up Tactics - Day 10."] },
      { name: "Month 5", topics: ["Setting up Tactics - Day 11.", "Setting up Tactics - Day 12.", "Micro Plans - Day 1.", "Micro Plans - Day 2.", "Micro Plans - Day 3.", "Micro Plans - Day 4.", "Micro Plans - Day 5.", "Micro Plans - Day 6."] },
      { name: "Month 6", topics: ["Micro Plans - Day 7.", "Micro Plans - Day 8.", "Psychology of Defense.", "Thinking - Beyond Forcing Moves.", "Visualization Training.", "Mate in 2 Puzzles.", "Easy Combinations.", "Playing from Positions."] }
    ]
  },
  {
    title: "Intermediate",
    level: "Level 5",
    subtitle: "Evaluation of Positions & Refining Middlegame Strategy - (48 Classes)",
    image: "/queen.png",
    theme: {
      bg: "bg-[#FFFFFF]", text: "text-[#EC4899]", btn: "bg-[#F472B6]", btnShadow: "shadow-[0_6px_0_#BE185D]", accent: "bg-[#F472B6]/10", border: "border-[#F472B6]", halo: "from-[#F472B6]/20"
    },
    points: [
      "Easy Opening Theories", "Opening Traps & Gambits", "Intermediate Tactics", "Endgame Strategies", "Positional Play & Mini Plans", "Middlegame Strategies", "Evaluation & Planning", "Famous Grandmaster Games"
    ],
    months: [
      { name: "Month 1", topics: ["Opening Theories - Day 1.", "Opening Theories - Day 2.", "Opening Traps - Day 1.", "Opening Traps - Day 2.", "Gambits - Day 1.", "Gambits - Day 2.", "Gambits - Day 3.", "Gambits - Day 4."] },
      { name: "Month 2", topics: ["Endgame Strategies - Day 1.", "Endgame Strategies - Day 2.", "Endgame Strategies - Day 3.", "Endgame Strategies - Day 4.", "Micro Plans - Day 1.", "Micro Plans - Day 2.", "Micro Plans - Day 3.", "Micro Plans - Day 4."] },
      { name: "Month 3", topics: ["Setting up Tactics - Day 1.", "Setting up Tactics - Day 2.", "Setting up Tactics - Day 3.", "Setting up Tactics - Day 4.", "Intermediate Tactics - Day 1.", "Intermediate Tactics - Day 2.", "Intermediate Tactics - Day 3.", "Intermediate Tactics - Day 4."] },
      { name: "Month 4", topics: ["Intermediate Tactics - Day 5.", "Intermediate Tactics - Day 6.", "Intermediate Tactics - Day 7.", "Intermediate Tactics - Day 8.", "Mini Plans - Day 1.", "Mini Plans - Day 2.", "Mini Plans - Day 3.", "Mini Plans - Day 4."] },
      { name: "Month 5", topics: ["Mini Plans - Day 5.", "Mini Plans - Day 6.", "Mini Plans - Day 7.", "Mini Plans - Day 8.", "Mini Plans - Day 9.", "Mini Plans - Day 10.", "Mini Plans - Day 11.", "Mini Plans - Day 12."] },
      { name: "Month 6", topics: ["Evaluation - Day 1.", "Evaluation - Day 2.", "Planning - Day 1.", "Planning - Day 2.", "Grandmaster Games - Day 1.", "Grandmaster Games - Day 2.", "Grandmaster Games - Day 3.", "Playing from Positions."] }
    ]
  },
  {
    title: "Advanced",
    level: "Level 6",
    subtitle: "High-level Technique & Strategic Patience Training - (48 Classes)",
    image: "/king.png",
    theme: {
      bg: "bg-[#FFFFFF]", text: "text-[#6366F1]", btn: "bg-[#6366F1]", btnShadow: "shadow-[0_6px_0_#4338CA]", accent: "bg-[#6366F1]/10", border: "border-[#6366F1]", halo: "from-[#6366F1]/20"
    },
    points: [
      "Named Endgame Positions", "Advanced Tactics", "Advanced Combinations", "Advanced Patterns Training", "Advanced Positional Play", "Technique", "Principles of Complex Endgame Play", "Playing from Positions"
    ],
    months: [
      { name: "Month 1", topics: ["Named Endgame Positions - Day 1.", "Named Endgame Positions - Day 2.", "Named Endgame Positions - Day 3.", "Named Endgame Positions - Day 4.", "Named Endgame Positions - Day 5.", "Named Endgame Positions - Day 6.", "Named Endgame Positions - Day 7.", "Principle of Two Weaknesses."] },
      { name: "Month 2", topics: ["Advanced Tactics - Day 1.", "Advanced Tactics - Day 2.", "Advanced Tactics - Day 3.", "Advanced Tactics - Day 4.", "Mini Plans.", "Technique.", "Advanced Combinations.", "Advanced Positional Play."] },
      { name: "Month 3", topics: ["Advanced Patterns Training - Day 1.", "Advanced Patterns Training - Day 2.", "Advanced Patterns Training - Day 3.", "Advanced Patterns Training - Day 4.", "Advanced Patterns Training - Day 5.", "Advanced Patterns Training - Day 6.", "Advanced Patterns Training - Day 7.", "Advanced Patterns Training - Day 8."] },
      { name: "Month 4", topics: ["Advanced Patterns Training - Day 9.", "Advanced Patterns Training - Day 10.", "Advanced Patterns Training - Day 11.", "Advanced Patterns Training - Day 12.", "Advanced Patterns Training - Day 13.", "Advanced Patterns Training - Day 14.", "Advanced Patterns Training - Day 15.", "Advanced Patterns Training - Day 16."] },
      { name: "Month 5", topics: ["Advanced Patterns Training - Day 17.", "Advanced Patterns Training - Day 18.", "Advanced Patterns Training - Day 19.", "Advanced Patterns Training - Day 20.", "Advanced Patterns Training - Day 21.", "Advanced Patterns Training - Day 22.", "Advanced Patterns Training - Day 23.", "Advanced Patterns Training - Day 24."] },
      { name: "Month 6", topics: ["Advanced Patterns Training - Day 25.", "Advanced Patterns Training - Day 26.", "Advanced Patterns Training - Day 27.", "Advanced Patterns Training - Day 28.", "Advanced Patterns Training - Day 29.", "Advanced Patterns Training - Day 30.", "Playing from Positions - Day 1.", "Playing from Positions - Day 2."] }
    ]
  },
  {
    title: "Expert",
    level: "Level 7",
    subtitle: "Deep Calculation & Professional Psychological Preparation - (48 Classes)",
    image: "/expert-pro.png",
    theme: {
      bg: "bg-[#FFFFFF]", text: "text-[#0891B2]", btn: "bg-[#22D3EE]", btnShadow: "shadow-[0_6px_0_#0E7490]", accent: "bg-[#22D3EE]/10", border: "border-[#0891B2]", halo: "from-[#22D3EE]/20"
    },
    points: [
      "Deep Calculation & Visualization", "Dynamic vs Static Evaluation", "Advanced Positional Play", "Pawn Structure Mastery", "Complex Tactical Combinations", "Advanced Endgame Technique", "Opening Depth Preparation", "Practical Decision Making & Tournament Skills"
    ],
    months: [
      { name: "Month 1", topics: ["Candidate Move Selection in Complex Positions.", "Multi-Branch Calculation.", "Deep Calculation in Quiet Positions.", "Long Variation Visualization (6–8 Moves Ahead).", "Evaluating Final Positions After Calculation.", "Calculation Under Time Pressure.", "Static Advantages vs Dynamic Compensation.", "Evaluating Imbalances in Complex Positions."] },
      { name: "Month 2", topics: ["Initiative vs Material Decisions.", "When to Transform Dynamic Advantage into Static Advantage.", "Risk Assessment in Sharp Positions.", "Practical Evaluation During Calculation.", "Prophylactic Thinking in Strategic Positions.", "Improving the Worst Placed Piece", "Strategic Maneuvering in Closed Positions.", "Control of Key Squares & Outposts."] },
      { name: "Month 3", topics: ["Strategic Exchanges & Piece Transformation.", "Long-Term Positional Planning.", "Identifying Pawn Structure Types.", "Strategic Pawn Break Planning.", "Weak Squares Created by Pawn Structures.", "Pawn Majorities & Minority Attack Concepts.", "Passed Pawn Creation & Blockade Strategy", "Transforming Pawn Structures for Advantage."] },
      { name: "Month 4", topics: ["Multi-Move Combination Calculation.", "Intermediate Moves (Zwischenzug) in Complex Positions.", "Deflection & Decoy in Advanced Combinations.", "Removing the Key Defender.", "Tactical Motifs in Strategic Positions.", "Combining Multiple Tactical Ideas in One Attack", "Advanced King & Pawn Endgame Concepts.", "Rook Endgame Activity & Counterplay."] },
      { name: "Month 5", topics: ["Minor Piece Endgame Strategy.", "Converting Small Advantages in Endgames.", "Defensive Endgame Techniques.", "Transition from Middlegame to Favorable Endgame.", "Move Order Nuances & Transpositions.", "Understanding Deep Opening Plans.", "Preparing Surprise Lines.", "Identifying Typical Middlegame Structures from Openings."] },
      { name: "Month 6", topics: ["Punishing Opponent Opening Inaccuracies.", "Building a Personal Opening Repertoire.", "Time Management in Complex Positions.", "Playing with Initiative Under Time Pressure.", "Handling Winning Positions Without Errors.", "Defending Difficult Positions Practically.", "Decision Making in Tournament Games.", "Post-Game Self Analysis & Improvement."] }
    ]
  },
  {
    title: "Master",
    level: "Level 8",
    subtitle: "Mastery of Dynamic Imbalances & Elite Preparation - (72 Classes)",
    image: "/grandmaster.png",
    theme: {
      bg: "bg-[#FFFFFF]", text: "text-[#B45309]", btn: "bg-[#FBBF24]", btnShadow: "shadow-[0_6px_0_#B45309]", accent: "bg-[#FBBF24]/10", border: "border-[#B45309]", halo: "from-[#FBBF24]/20"
    },
    points: [
      "Advanced Calculation Training", "Strategic Imbalance Mastery", "Advanced Piece Coordination", "Modern Opening Preparation", "Endgame Precision & Tablebase Thinking", "Practical Tournament Strategy", "Game Analysis & Chess Research", "Professional Chess Thinking"
    ],
    months: [
      { name: "Month 1", topics: ["Calculation Discipline in Extremely Complex Positions.", "Handling Multiple Critical Variations.", "Deep Forcing Sequence Analysis.", "Calculation in Strategic Sacrifice Positions.", "Accuracy in Long Tactical Lines.", "Calculation with Limited Time.", "Recognizing Hidden Resources.", "Eliminating Calculation Bias."] },
      { name: "Month 2", topics: ["Training Calculation Stamina.", "Understanding Material Imbalances.", "Playing with Exchange Advantage or Deficit.", "Piece vs Pawn Imbalances.", "Quality Sacrifice Concepts.", "Playing with Opposite Advantages.", "Dynamic Compensation Understanding.", "Transforming Imbalances into Winning Chances."] },
      { name: "Month 3", topics: ["Strategic Risk Evaluation.", "Master-Level Positional Judgment.", "Harmonizing Piece Activity.", "Centralization Principles in Master Play.", "Domination of Opponent Pieces.", "Piece Restriction Strategies.", "Maximum Piece Efficiency.", "Strategic Piece Re-routing."] },
      { name: "Month 4", topics: ["Building Ideal Piece Setups.", "Long-Term Piece Coordination Plans.", "Piece Activity vs Material Decisions.", "Database-Based Opening Research.", "Engine-Assisted Opening Analysis.", "Finding Opening Novelties.", "Anti-Preparation Strategies.", "Deep Preparation for Mainline Openings."] },
      { name: "Month 5", topics: ["Psychological Opening Choices.", "Preparing Opponent-Specific Lines.", "Understanding Modern Opening Trends.", "Managing Opening Repertoires.", "Advanced Endgame Calculation.", "Tablebase Concepts in Practical Play.", "Complex Multi-Piece Endgames.", "Zugzwang in Advanced Endgames."] },
      { name: "Month 6", topics: ["Fortress Construction & Breaking.", "Precision in Winning Difficult Endgames.", "Resourceful Defensive Endgames.", "Converting Minimal Advantages.", "Endgame Study Training.", "Tournament Preparation Systems.", "Energy & Focus Management.", "Playing Different Opponent Styles."] },
      { name: "Month 7", topics: ["Match Strategy in Long Events.", "Handling Critical Tournament Moments.", "Practical Risk Decisions.", "Clock Pressure Strategy.", "Psychological Resilience in Competition.", "Learning from Tournament Performance.", "Deep Game Annotation Techniques.", "Engine vs Human Evaluation Differences."] },
      { name: "Month 8", topics: ["Identifying Critical Moments in Games.", "Building Personal Pattern Databases.", "Understanding Strategic Turning Points.", "Learning from Classical Master Games.", "Analyzing Modern Super-GM Games.", "Extracting Lessons from Losses.", "Developing Analytical Discipline.", "Master-Level Decision Framework."] },
      { name: "Month 9", topics: ["Evaluating Critical Positions Accurately.", "Balancing Calculation & Intuition.", "Long-Term Strategic Vision.", "Practical Simplification Decisions.", "Playing for Maximum Winning Chances.", "Avoiding Over-Calculation Errors.", "Practical Defense Against Strong Opponents.", "Building a Professional Chess Mindset."] }
    ]
  }
];
export default function CourseSection() {
  const [selectedCourse, setSelectedCourse] = useState<typeof courses[0] | null>(null);
  const [activeMonth, setActiveMonth] = useState(0);

  // 1. Create a reference for the scrollable container
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // 2. Reset scroll whenever the month or course changes
  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [activeMonth, selectedCourse]);

  useEffect(() => {
    if (selectedCourse) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [selectedCourse]);

  return (
    <section className="bg-[#F8FBFF] py-10 md:py-24 px-4 sm:px-6">
      <div className="container mx-auto max-w-7xl">
        
        {/* --- HEADER --- */}
        <div className="text-center mb-10 md:mb-16">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="inline-flex items-center gap-2 bg-white border-2 border-slate-100 text-slate-600 px-4 py-2 rounded-full mb-6 shadow-sm">
            <Star size={16} className="text-[#F59E0B] fill-[#F59E0B]" />
            <span className="text-[10px] font-black uppercase tracking-widest">Our Learning Path</span>
          </motion.div>
          
          <h2 className="text-3xl md:text-5xl font-[1000] text-slate-900 leading-tight">
            Level Up Your <span className="text-[#2563EB]">Game</span>
          </h2>
          
          <p className="mt-4 text-slate-600 font-bold text-sm md:text-base max-w-3xl mx-auto leading-relaxed px-4">
            At PriyaRang, we don’t just teach chess. We teach <span className="text-[#2563EB] font-black">SkillMate™</span> — a structured life-skills curriculum through chess.
          </p>
        </div>

        {/* --- GRID --- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map((course, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className={`flex flex-col bg-white rounded-[2rem] p-6 border-2 ${course.theme.border} transition-all relative group h-full overflow-hidden hover:shadow-2xl hover:-translate-y-1 duration-300`}
            >
              <div className="flex items-center justify-between mb-6 relative z-10">
                <div className={`${course.theme.btn} text-white text-[9px] font-black px-3 py-1 rounded-full uppercase`}>
                  {course.level}
                </div>
                <div className="flex items-center gap-1">
                   <Zap size={10} className={course.theme.text} fill="currentColor" />
                   <span className="text-[8px] font-black uppercase tracking-tighter text-slate-500">SkillMate™</span>
                </div>
              </div>

              <div className="h-32 flex items-center justify-center mb-4 relative z-10">
                <div className="relative w-32 h-32 group-hover:scale-110 transition-transform duration-500">
                  <Image src={course.image} alt={course.title} fill className="object-contain" />
                </div>
              </div>

              <h3 className="text-lg font-black text-slate-900 mb-4 h-12 flex items-center leading-tight relative z-10">
                {course.title}
              </h3>
              
              <ul className="space-y-2 mb-8 flex-grow relative z-10">
                {course.points.map((point, pIdx) => (
                  <li key={pIdx} className="flex items-start gap-2">
                    <Check size={14} className={`${course.theme.text} mt-0.5 shrink-0`} />
                    <span className="text-slate-600 text-[12px] font-bold leading-tight">{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-2 relative z-10">
                <button 
                  onClick={() => { setSelectedCourse(course); setActiveMonth(0); }}
                  className={`w-full py-4 ${course.theme.btn} text-white rounded-2xl font-black text-[11px] uppercase tracking-widest ${course.theme.btnShadow} active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-2`}
                >
                  <BookOpen size={16} /> Explore Syllabus
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* --- SYLLABUS MODAL --- */}
        <AnimatePresence>
          {selectedCourse && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-0 md:p-6 bg-slate-900/95 backdrop-blur-md overflow-hidden">
              <motion.div 
                initial={{ opacity: 0, y: 50 }} 
                animate={{ opacity: 1, y: 0 }} 
                exit={{ opacity: 0, y: 50 }}
                className="bg-white w-full h-full md:h-[85vh] max-w-6xl overflow-hidden flex flex-col md:rounded-[3rem] shadow-2xl relative"
              >
                {/* 1. HEADER */}
                <div className="relative h-[110px] md:h-[130px] bg-gradient-to-r from-[#2563EB] to-[#1d4ed8] overflow-hidden shrink-0 flex items-center px-6 md:px-12">
                    <div className="absolute top-0 right-80 h-full w-[25%] pointer-events-none hidden md:block">
                        <img 
                            src="/course.png" 
                            alt="" 
                            className="w-full h-full object-cover opacity-100"
                            style={{ clipPath: 'polygon(15% 0%, 100% 0%, 100% 100%, 0% 100%)' }}
                        />
                    </div>

                    <div className="relative z-10 text-white w-full">
                        <div className="flex items-center gap-2 mb-1">
                            <Trophy size={12} className="text-blue-100 opacity-80" />
                            <span className="text-[8px] md:text-[9px] font-black uppercase tracking-widest text-blue-100 opacity-80">{selectedCourse.level} Roadmap</span>
                        </div>
                        
                        <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-6">
                            <div className="flex-grow">
                                <h2 className="text-xl md:text-2xl font-black tracking-tight leading-none">{selectedCourse.title} Foundations</h2>
                                <p className="text-[10px] md:text-sm font-medium text-blue-50 opacity-90 mt-1 max-w-md">{selectedCourse.subtitle}</p>
                            </div>

                            <div className="md:mr-16 inline-flex items-center gap-2 bg-white/15 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20 w-fit shrink-0">
                                <Zap size={12} className="text-blue-200 fill-blue-200" />
                                <span className="text-[8px] md:text-[9px] font-black uppercase tracking-widest text-white">SkillMate™ Certified</span>
                            </div>
                        </div>
                    </div>

                    <button 
                        onClick={() => setSelectedCourse(null)}
                        className="absolute top-3 right-3 md:top-6 md:right-8 text-white/60 hover:text-white transition-colors z-30 p-1.5 hover:bg-white/10 rounded-full"
                    >
                        <X size={22} strokeWidth={3} />
                    </button>
                </div>

                {/* 2. BODY SECTION */}
                <div className="flex flex-col md:flex-row flex-grow overflow-hidden bg-[#FAFBFF]">
                    
                    {/* MOBILE NAVIGATION */}
                    <div className="md:hidden flex overflow-x-auto bg-white border-b border-slate-100 px-4 py-3 gap-2 no-scrollbar shrink-0">
                      {selectedCourse.months.map((month, mIdx) => (
                        <button
                          key={mIdx}
                          onClick={() => setActiveMonth(mIdx)}
                          className={`flex-shrink-0 px-4 py-2 rounded-full text-[9px] font-black uppercase transition-all ${
                            activeMonth === mIdx 
                            ? `${selectedCourse.theme.btn} text-white shadow-md` 
                            : "bg-slate-50 text-slate-400 border border-slate-100"
                          }`}
                        >
                          {month.name}
                        </button>
                      ))}
                    </div>

                    {/* DESKTOP SIDEBAR */}
                    <div className="w-60 bg-white border-r border-slate-100 p-6 shrink-0 overflow-y-auto hidden md:block">
                        <h4 className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-6">Course Modules</h4>
                        <div className="relative space-y-6">
                            <div className="absolute left-[11px] top-2 bottom-6 w-[1px] border-l border-dashed border-slate-200" />
                            {selectedCourse.months.map((month, mIdx) => (
                                <button 
                                    key={mIdx}
                                    onClick={() => setActiveMonth(mIdx)}
                                    className="relative flex items-center gap-4 group w-full text-left"
                                >
                                    <div className={`w-6 h-6 rounded-full border-4 transition-all z-10 ${
                                        activeMonth === mIdx 
                                        ? `bg-white ${selectedCourse.theme.border}` 
                                        : mIdx < activeMonth ? 'bg-green-500 border-green-500' : 'bg-slate-50 border-slate-100'
                                    }`} />
                                    <span className={`text-[13px] font-black transition-colors ${activeMonth === mIdx ? 'text-slate-900' : 'text-slate-400'}`}>
                                        {month.name}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* TOPICS AREA (SCROLLABLE) */}
                    <div 
                      ref={scrollContainerRef}
                      className="flex-grow overflow-y-auto p-6 md:p-10"
                    >
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-2 h-2 rounded-full bg-amber-500" />
                            <h3 className="text-lg md:text-xl font-black text-slate-800 uppercase tracking-tight">
                                {selectedCourse.months[activeMonth].name} – Topics
                            </h3>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 pb-16">
                            {selectedCourse.months[activeMonth].topics.map((topic, tIdx) => (
                                <motion.div 
                                    key={tIdx}
                                    initial={{ opacity: 0, x: 10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: tIdx * 0.01 }}
                                    className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all group flex items-start gap-4"
                                >
                                    <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center p-2 shrink-0">
                                        <Image src={selectedCourse.image} alt="" width={28} height={28} className="object-contain opacity-30 group-hover:opacity-80 transition-opacity" />
                                    </div>
                                    <div className="flex flex-col">
                                        <h5 className="font-bold text-slate-900 text-sm leading-tight group-hover:text-blue-600 transition-colors">
                                            {topic}
                                        </h5>
                                        <span className="text-[7px] font-black uppercase tracking-widest text-slate-400 mt-1">Mastery Path</span>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="hidden md:block py-2.5 bg-white border-t border-slate-100 text-center shrink-0">
                     <p className="text-[8px] font-black text-slate-400 uppercase tracking-[0.3em]">
                        PriyaRang Academy Curriculum © 2026
                     </p>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}