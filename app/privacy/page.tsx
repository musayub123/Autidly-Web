'use client'
import '@/styles/privacy.css'
import Navbar from "@/components/Landing/Navbar/Navbar";
import Spacing from "@/components/Spacing/Spacing";
import Footer from '@/components/Landing/Footer/Footer';

export default function PrivacyPolicy () {
   return <>
      <Navbar />
      <Spacing size={7} />
      <div className="privacy">
         <div className="privacy-box">
            <div className="text-b bold-700 pd-05 mb-2">Privacy Policy</div>
            <div className="text-xs pd-05"><b>Effective Date:</b> September 1, 2025</div>
            <div className="text-xs pd-05">Autidly (“we”, “our”, “us”) is committed to protecting the privacy of our customers and their subcontractors. This Privacy Policy explains how we collect, use, store, and protect personal data when you use our software services.</div>
            <div className="text-xs pd-05">By using Autidly, you agree to this Privacy Policy.</div>

            <div className="text-sm bold-700 pd-1 mt-1">1. Who We Are</div>
            <p className='text-xs pd-05'>
               Autidly provides compliance automation software for construction
               contractors. Our platform helps contractors manage subcontractor
               compliance by reading uploaded documents, extracting expiry dates,
               and sending reminders.
            </p>

            <div className="text-sm bold-700 pd-1 mt-1">2. Data We Collect</div>
            <p className='text-xs pd-05'>We may collect and process the following data:</p>

            <p className="text-s bold-700 mt-2 pd-05">From customers (contractors):</p>
            <ul>
               <li className='text-xs pd-05'>Name, email address, phone number, and company details</li>
               <li className='text-xs pd-05'>Billing information and payment details (processed securely via Stripe)</li>
               <li className='text-xs pd-05'>Login credentials for account access</li>
            </ul>

            <p className="text-s bold-700 mt-2 pd-05">From subcontractor documents (uploaded by customers):</p>
            <ul>
               <li className='text-xs pd-05'>Subcontractor names and business details</li>
               <li className='text-xs pd-05'>Compliance documents (e.g., insurance certificates, accreditations, licenses)</li>
               <li className='text-xs pd-05'>Expiry dates and compliance status</li>
            </ul>

            <div className="text-sm bold-700 pd-1 mt-1">3. How We Use Data</div>
            <p className='text-xs pd-05'>We use personal data for the following purposes:</p>
            <ul>
               <li className='text-xs pd-05'>To provide access to the Autidly platform</li>
               <li className='text-xs pd-05'>To process payments and manage subscriptions</li>
               <li className='text-xs pd-05'>To track and display compliance status of subcontractors</li>
               <li className='text-xs pd-05'>To send automated reminders of upcoming expiries</li>
               <li className='text-xs pd-05'>To communicate with customers about updates, service notices, or support</li>
            </ul>
            <p className="text-xs pd-05">We do not use subcontractor data for marketing.</p>

            <div className="text-sm bold-700 pd-1 mt-1">4. Legal Basis for Processing</div>
            <p className='text-xs pd-05'>We process data under the following lawful bases:</p>
            <ul>
               <li className='text-xs pd-05'><strong>Contract:</strong> to deliver our software and services to customers</li>
               <li className='text-xs pd-05'><strong>Legitimate interests:</strong> to improve our platform and ensure compliance tracking is effective</li>
               <li className='text-xs pd-05'><strong>Legal obligations:</strong> to comply with UK data protection law</li>
            </ul>

            <div className="text-sm bold-700 pd-1 mt-1">5. Sharing of Data</div>
            <p className='text-xs pd-05'>We only share personal data with:</p>
            <ul>
               <li className='text-xs pd-05'>Stripe (for payment processing)</li>
               <li className='text-xs pd-05'>Service providers who help operate our platform (e.g., hosting and cloud services)</li>
               <li className='text-xs pd-05'>Regulators or authorities if legally required</li>
            </ul>
            <p className="text-xs pd-05">We do not sell or trade personal data.</p>

            <div className="text-sm bold-700 pd-1 mt-1">6. Data Storage and Security</div>
            <p className='text-xs pd-05'>
               Data is stored securely on cloud servers within the UK or EEA. We
               apply appropriate technical and organizational measures to protect
               against loss, misuse, or unauthorized access. Access to data is
               restricted to authorized personnel only.
            </p>

            <div className="text-sm bold-700 pd-1 mt-1">7. Data Retention</div>
            <p className='text-xs pd-05'>We retain data as follows:</p>
            <ul>
               <li className='text-xs pd-05'>Customer account data is retained while the subscription is active.</li>
               <li className='text-xs pd-05'>
                  Subcontractor documents are retained only as long as required for
                  compliance tracking, after which they may be archived or deleted.
               </li>
               <li className='text-xs pd-05'>
                  Upon cancellation, we will delete or anonymise personal data after
                  14 days unless required by law to keep it
                  longer.
               </li>
            </ul>

            <div className="text-sm bold-700 pd-1 mt-1">8. Your Rights</div>
            <p className='text-xs pd-05'>Under UK GDPR, individuals have the right to:</p>
            <ul>
               <li className='text-xs pd-05'>Access the data we hold about them</li>
               <li className='text-xs pd-05'>Request correction of inaccurate data</li>
               <li className='text-xs pd-05'>Request deletion of data (where legally permitted)</li>
               <li className='text-xs pd-05'>Restrict or object to processing in certain circumstances</li>
               <li className='text-xs pd-05'>Data portability (request a copy of data in a machine-readable format)</li>
            </ul>
            <p className="text-xs pd-05">
               Requests can be made by contacting us at <b>info@ayubautomate.co.uk</b>.
            </p>

            <div className="text-sm bold-700 pd-1 mt-1">9. International Transfers</div>
            <p className='text-xs pd-05'>
               If data is transferred outside the UK or EEA, we will ensure
               appropriate safeguards (such as Standard Contractual Clauses) are in
               place.
            </p>

            <div className="text-sm bold-700 pd-1 mt-1">10. Changes to this Policy</div>
            <p className='text-xs pd-05'>
               We may update this Privacy Policy from time to time. We will notify
               customers of material changes.
            </p>

            <div className="text-sm bold-700 pd-1 mt-1">11. Contact Us</div>
            <p className='text-xs pd-05 fit'>For questions about this Privacy Policy or to exercise your rights, please contact us at:</p>
            <p className="text-xs pd-05 fit">Autidly</p>
            <p className='text-xs pd-05 fit'>
               <a href="mailto:info@ayubautomate.co.uk" className="text-blue-600 underline">
                  info@ayubautomate.co.uk
               </a>
            </p>
            <Spacing size={4} />
         </div>
      </div>
      <Footer />
   </>
}
