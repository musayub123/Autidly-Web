'use client';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BarChart2, CheckCircle, Clock, FolderCheck, Shield, Users, Zap } from 'lucide-react';

const tagSize = 15
const tagStrokeWidth = 3
const tags = [
   <><Zap size={tagSize} color='#00BFA6' strokeWidth={tagStrokeWidth} /> Fast Setup, Zero Hassle</>,
   <><CheckCircle size={tagSize} color='#4CAF50' strokeWidth={tagStrokeWidth} /> Automated Compliance Reminders</>,
   <><Shield size={tagSize} color='#5C6AC4' strokeWidth={tagStrokeWidth} /> Secure & Reliable</>,
   <><BarChart2 size={tagSize} color='#FFB400' strokeWidth={tagStrokeWidth} /> Clear Insights at a Glance</>,
   <><Users size={tagSize} color='#FF6B6B' strokeWidth={tagStrokeWidth} /> Built for Contractors & Teams</>,
   <><Clock size={tagSize} color='#00BFA6' strokeWidth={tagStrokeWidth} /> Save Hours Every Week</>,
   <><FolderCheck size={tagSize} color='#5C6AC4' strokeWidth={tagStrokeWidth} /> All Documents, One Place</>,
]
const tagsColors = [
   "#00BFA6",
   "#4CAF50",
   "#5C6AC4",
   "#FFB400",
   "#FF6B6B",
   "#00BFA6",
   "#5C6AC4"
]

export default function HeroTag() {
   const [index, setIndex] = useState(0);

   useEffect(() => {
      const interval = setInterval(() => {
         setIndex(prev => (prev + 1) % tags.length);
      }, 2000);
      return () => clearInterval(interval);
   }, []);

   return (
      <div className="tag text-xxxs fit mb-2 pd-05 pdx-15" style={{ borderColor: tagsColors[index] }}>
         <AnimatePresence mode="wait">
            <motion.div
               key={tags.indexOf(tags[index])}
               initial={{ y: 20, opacity: 0 }}
               animate={{ y: 0, opacity: 1 }}
               exit={{ y: -20, opacity: 0 }}
               transition={{ duration: 0.3 }}
            >
               <div className='text-xxxs bold-600 dfb align-center justify-center gap-4' style={{ whiteSpace: "nowrap" }}>{tags[index]}</div>
            </motion.div>
         </AnimatePresence>
      </div>
   );
}