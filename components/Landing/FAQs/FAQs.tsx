'use client'
import "./FAQs.css"
import { ChevronDown, ChevronUp } from "lucide-react";
import { ReactNode, useState } from 'react';

export default function FAQs() {
   const [openIndex, setOpenIndex] = useState(0);
   const handleToggle = (index: number) => {
      setOpenIndex(openIndex === index ? 0 : index);
   };

   const faqs = [
   {
      question: "What does your system actually do?",
      answer:
         "Our system reads subcontractor documents automatically, identifies the document type, and extracts expiry dates. It then tracks compliance, sends automated reminders to subcontractors before expiry, and gives you a clear dashboard so your team always knows who’s up-to-date and who isn’t."
   },
   {
      question: "Why is this better than doing it manually?",
      answer:
         "Most contractors spend 4–6 hours every week chasing subcontractors for renewals and checking paperwork. With our system, that entire process is automated — so your team gets that time back and compliance risks are drastically reduced."
   },
   {
      question: "What happens if a subcontractor ignores the reminders?",
      answer:
         "The system flags them as non-compliant in your dashboard, so you know before they show up on site without valid insurance. That means no more last-minute scrambles or exposure to uninsured work."
   },
   {
      question: "How accurate is the document reading?",
      answer:
         "Our backend code is built specifically for insurance and compliance docs. It’s over 95% accurate at identifying the document type and expiry date. If something can’t be read with certainty, the system highlights it for a quick manual check."
   },
   {
      question: "Do subcontractors need to learn a new system?",
      answer:
         "No. They just upload their documents via a simple form. From there, the system handles everything else. Subcontractors get reminder emails — they don’t need to log in or manage another platform."
   },
   {
      question: "What happens to our data? Is it secure?",
      answer:
         "Yes. All documents are securely stored in the cloud, with access restricted to your team. We use enterprise-grade hosting, automated backups, and strong encryption to protect your compliance data."
   },
   {
      question: "How much does it cost?",
      answer:
         "Right now we’re in founder pricing at £199/month. That’s limited to our first 7 clients. After that, our standard pricing starts at £349/month. Founder clients are locked into that early rate for life."
   }
   ];

   return (
      <section className="faq-section-container" id="faqs">
         <h2>Frequently Asked Questions</h2>
         <div className="faq-list-space">
            {faqs.map((faq, index) => (
               <FaqItem
                  key={index}
                  question={faq.question}
                  answer={faq.answer}
                  isOpen={openIndex === index}
                  onToggle={() => handleToggle(index)}
               />
            ))}
         </div>
      </section>
   );
}


function FaqItem({ question, answer, isOpen, onToggle }: { question: string, answer: ReactNode, isOpen: boolean, onToggle: () => void }) {
   return (
      <div className="faq-item-container">
         <button className="faq-button" onClick={onToggle} aria-expanded={isOpen}>
            <span>{question}</span>
            {isOpen ? <ChevronUp /> : <ChevronDown />}
         </button>
         <div className={`faq-answer-wrapper ${isOpen ? 'open' : ''}`}>
            <div className="faq-answer-content">{answer}</div>
         </div>
      </div>
   );
}