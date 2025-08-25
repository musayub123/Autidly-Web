'use client';
import "./HowItWorks.css"
import { motion } from 'framer-motion';

const steps = [
   {
      img: 'assets/how/submit-info.png',
      title: 'Submit Contractor Info',
      description: 'Contractors and subs fill out a simple online form to upload insurance, licenses, and compliance docs.',
   },
   {
      img: 'assets/how/document-organized.png',
      title: 'Documents Organized Automatically',
      description: 'Everything is securely stored and tracked in your dashboard — no messy emails or spreadsheets.',
   },
   {
      img: 'assets/how/alerts.png',
      title: 'Get Alerts & Stay Compliant',
      description: 'Receive automatic reminders for expiring insurance or missing documents, keeping your business protected.',
   },
];

export default function HowItWorks() {
   return (
      <section className="how-it-works" id="how">
         <h2>How It Works</h2>
         <div className="steps">
         {steps.map((step, index) => (
            <motion.div
               key={index}
               className="step"
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: index * 0.2, duration: 0.5 }}
            >
               <div className="step-image">
                  <img src={step.img} alt="image" />
               </div>
               <div className="text-sm bold-700 pd-1 mt-1 text-left full pdx-15">{step.title}</div>
               <div className="text-xxs grey-4 text-left mb-2 full pdx-15">{step.description}</div>
            </motion.div>
         ))}
         </div>
      </section>
   );
}
