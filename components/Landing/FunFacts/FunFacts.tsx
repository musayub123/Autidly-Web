'use client'
import "./FunFacts.css"

const funFacts = [
   {
      title: "Save 4–5 Hours Weekly",
      description: "No more chasing paperwork — Autidly gives you time back every week."
   },
   {
      title: "Stress-Free Compliance",
      description: "Expiring insurance? Missing docs? We’ll remind them — so you don’t need to worry."
   },
   {
      title: "Subcontractors Love It",
      description: "Uploading documents is fast, simple, and frustration-free."
   },
   {
      title: "Hands-Off Automation",
      description: "From reminders to tracking, everything runs in the background. You won’t lift a finger."
   }
];


export default function FunFacts () {
   return (
      <section className="fun-facts-section" id="fun-fact">
         <h2>Fun Facts</h2>

         <div className="fun-fact-list">
            {funFacts.map((t, i) => (
               <blockquote key={i} className="fun-fact-card">
                  <div className="title">{t.title}</div>
                  <div>{t.description}</div>
               </blockquote>
            ))}
         </div>
      </section>
   );
}
