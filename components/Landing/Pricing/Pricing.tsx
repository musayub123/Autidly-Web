'use client'
import './Pricing.css'
import Link from 'next/link';

export default function PricingTable () {
   const startBasicPlan = () => {
      return 'https://buy.stripe.com/4gM4gy72nc7m5rw8wS7AI00'
   }

   return (
      <section className="pricing-section" id='pricing'>
         <h2>Pricing</h2>
         <div className="pricing-cards">
            <div className="pricing-card">
               <div className='text-xxs text-left full'>Founder</div>
               <div className="price">
                  £199<span>/month</span>
               </div>
               <ul>
                  <li>Unlimited subcontractor uploads</li>
                  <li>Automatic document type & expiry date detection</li>
                  <li>Expiry alerts & status dashboards</li>
                  <li>Automated reminder emails to subcontractors (30/14/7 days)</li>
                  <li>Centralized compliance tracker (all docs in one place)</li>
                  <li>Role-based access for your team</li>
                  <li>Basic onboarding & support</li>
               </ul>
               <Link href={startBasicPlan()} target="_blank" className='text-xs full'>
                  <button className="xxs full pd-1" onClick={startBasicPlan}>Get Started</button>
               </Link>
               <p className="note">Manage or delete existing tracked sites anytime.</p>
            </div>
         </div>
      </section>
   );
}
