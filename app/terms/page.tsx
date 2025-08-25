'use client'
import '@/styles/privacy.css'
import Navbar from "@/components/Landing/Navbar/Navbar";
import Spacing from "@/components/Spacing/Spacing";
import Footer from '@/components/Landing/Footer/Footer';

export default function TermsAndConditions () {
   return <>
      <Navbar />
      <Spacing size={7} />
      <div className="privacy">
         <div className="privacy-box">
            <div className="text-b bold-700 pd-05 mb-2">Terms and Conditions</div>
            <div className="text-xs pd-05"><b>Effective Date:</b> September 1, 2025</div>
            <div className="text-xs mb-3">
               Welcome to Autidly. These Terms of Service (“Terms”) set out the rules
               for using our software and services. By subscribing to or using
               Autidly, you agree to these Terms. If you do not agree, please do not
               use the service.
            </div>

            <div className="text-sm bold-700 pd-1 mt-1">1. About Us</div>
            <ul>
               <li className="text-xs pd-05">Autidly provides software services to construction contractors. Our
               system automates subcontractor compliance tracking by reading
               uploaded documents, extracting expiry dates, and sending automated
               reminders.</li>
               <li className="text-xs pd-05">Our customers are construction businesses, contractors, and firms
               that hire subcontractors. We do not sell services directly to
               individual subcontractors.</li>
            </ul>

            <div className="text-sm bold-700 pd-1 mt-1">2. Subscriptions and Payments</div>
            <ul>
               <li className='text-xs pd-05'>Access to Autidly is provided on a subscription basis.</li>
               <li className='text-xs pd-05'>Subscriptions are billed automatically each month via Stripe.</li>
               <li className='text-xs pd-05'>Payments are non-refundable, except where required by law.</li>
               <li className='text-xs pd-05'>If a payment fails, we may suspend access until payment is resolved.</li>
            </ul>

            <div className="text-sm bold-700 pd-1 mt-1">3. Cancellations and Termination</div>
            <ul>
               <li className='text-xs pd-05'>Customers can cancel at any time through their account settings.</li>
               <li className='text-xs pd-05'>Service will continue until the end of the current billing cycle.</li>
               <li className='text-xs pd-05'>No partial refunds will be issued for unused periods.</li>
               <li className='text-xs pd-05'>We may suspend or terminate accounts in cases of misuse, non-payment, or breach of these Terms.</li>
            </ul>

            <div className="text-sm bold-700 pd-1 mt-1">4. Use of the Service</div>
            <ul>
               <li className='text-xs pd-05'>
                  Customers are responsible for ensuring all uploaded documents are valid and accurate.
               </li>
               <li className='text-xs pd-05'>
                  Autidly provides automation tools, but final responsibility for compliance checks remains with the customer.
               </li>
               <li className='text-xs pd-05'>
                  Customers must not misuse the service, attempt to disrupt its operation, or use it for unlawful purposes.
               </li>
            </ul>

            <div className="text-sm bold-700 pd-1 mt-1">5. Liability</div>
            <ul>
               <li className='text-xs pd-05'>
                  Autidly is provided “as is.” We make no guarantees that the service
                  will be error-free or uninterrupted.
               </li>
               <li className='text-xs pd-05'>
                  We are not liable for losses or damages resulting from reliance on
                  the service, including where subcontractor documents are invalid,
                  missing, or expired.
               </li>
               <li className='text-xs pd-05'>
                  Nothing in these Terms limits liability that cannot be excluded
                  under UK law.
               </li>
            </ul>

            <div className="text-sm bold-700 pd-1 mt-1">6. Data and Privacy</div>
            <p className='text-xs pd-05 dfb gap-5'>
               We process customer and subcontractor data in line with our{" "}
               <a href="/privacy" className="text-xs fit visible-link">Privacy Policy</a>
            </p>
            <p className='text-xs pd-05'>
               Customers are responsible for ensuring they have the right to upload
               and process subcontractor documents.
            </p>

            <div>
               <div className="text-sm bold-700 pd-1 mt-1">
                  7. Changes to the Service or Terms
               </div>
               <p className='text-xs pd-05'>
                  We may update the service and these Terms from time to time.
               </p>
               <p className='text-xs pd-05'>
                  Customers will be notified of material changes, and continued use of
                  the service after changes means acceptance of the new Terms.
               </p>
            </div>

            <div>
               <div className="text-sm bold-700 pd-1 mt-1">8. Governing Law</div>
               <p className='text-xs pd-05'>
                  These Terms are governed by the laws of England and Wales. Disputes
                  will be subject to the exclusive jurisdiction of the courts of
                  England and Wales.
               </p>
            </div>

            <div>
               <div className="text-sm bold-700 pd-1 mt-1">9. Contact</div>
               <p className='text-xs pd-05'>If you have any questions about these Terms, please contact us at:</p>
               <p className='text-xs pd-05'>Autidly</p>
               <p className='text-xs pd-05 fit'>
                  <a href="mailto:info@ayubautomate.co.uk" className="text-blue-600 underline">
                     info@ayubautomate.co.uk
                  </a>
               </p>
            </div>
            <Spacing size={2} />
         </div>
      </div>
      <Footer />
   </>
}
