export default function Terms() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <div className="card">
        <div className="flex items-center gap-3 mb-6">
          <div className="text-3xl">📜</div>
          <div>
            <h1 className="text-2xl font-bold text-white">Terms of Service</h1>
            <p className="text-gray-400 text-sm">Last updated: June 1, 2024 · Governed by Indian law</p>
          </div>
        </div>

        <div className="space-y-8 text-gray-300 text-sm leading-relaxed">
          <section>
            <h2 className="text-lg font-bold text-white mb-2">1. Acceptance of Terms</h2>
            <p>By creating an account or using CareerConnect (operated by CareerConnect Technologies Pvt. Ltd.), you agree to these Terms of Service. If you do not agree, do not use the platform.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-2">2. Platform Description & Users</h2>
            <p>CareerConnect is a two-sided marketplace connecting:</p>
            <ul className="list-disc list-inside space-y-1 text-gray-400 mt-2">
              <li><strong className="text-white">Job Seekers:</strong> Students and graduates seeking internships and jobs</li>
              <li><strong className="text-white">Employers:</strong> Companies seeking to hire talent</li>
            </ul>
            <p className="mt-2">We are a platform, not an employment agency. We do not guarantee employment or hiring outcomes.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-2">3. Payment & Subscription Terms</h2>
            <div className="space-y-2">
              <p><strong className="text-white">Premium Subscriptions:</strong> Automatically renew unless cancelled 24 hours before renewal. Charged to your payment method on file.</p>
              <p><strong className="text-white">Job Posting Credits:</strong> Non-refundable once a job has been posted. Credits expire 12 months from purchase.</p>
              <p><strong className="text-white">Transaction Fees:</strong> A 5% success fee is charged when a job seeker formally accepts an offer made through CareerConnect (evidenced by an offer letter). This fee is invoiced to the employer.</p>
              <p><strong className="text-white">Refunds:</strong> Premium subscriptions refundable within 7 days if no premium features were used. Contact support@careerconnect.io.</p>
              <p><strong className="text-white">Payment Processing:</strong> Payments via Razorpay. PCI-DSS compliant. Card data never stored on our servers.</p>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-2">4. User Conduct</h2>
            <p>You agree not to:</p>
            <ul className="list-disc list-inside space-y-1 text-gray-400 mt-2">
              <li>Post fake job listings or fraudulent applications</li>
              <li>Harass, stalk, or discriminate against other users</li>
              <li>Attempt to bypass security measures (rate limits, auth)</li>
              <li>Upload malware, viruses, or harmful files</li>
              <li>Reverse engineer, scrape, or replicate the platform for commercial use</li>
              <li>Misrepresent your identity, qualifications, or company</li>
            </ul>
            <p className="mt-2">Violations may result in immediate account termination without refund.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-2">5. Employer Responsibilities</h2>
            <ul className="list-disc list-inside space-y-1 text-gray-400">
              <li>All job listings must be genuine and accurately described</li>
              <li>Stipend/salary must be as advertised. Remote listings must not require on-site attendance</li>
              <li>No discriminatory requirements based on religion, caste, gender, or disability</li>
              <li>Interview process must be completed within 30 days of shortlisting</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-2">6. Intellectual Property</h2>
            <p>All platform content, design, and code are owned by CareerConnect Technologies Pvt. Ltd. User-submitted content (resumes, cover letters) remains the property of the user, with a limited licence to CareerConnect to display it for hiring purposes.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-2">7. Limitation of Liability</h2>
            <p>CareerConnect's maximum liability for any claim is limited to the amount paid by the user in the 3 months preceding the claim. We are not liable for job outcomes, salary disputes, or employer conduct.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-2">8. Governing Law & Disputes</h2>
            <p>These Terms are governed by the laws of India. Any disputes shall be resolved in the courts of Bangalore, Karnataka. For consumer disputes, users may also approach the Consumer Disputes Redressal Commission.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-2">9. Contact</h2>
            <p>Legal: <strong className="text-primary-400">legal@careerconnect.io</strong></p>
            <p>Grievance Officer (IT Act 2000): <strong className="text-primary-400">grievance@careerconnect.io</strong> · Respond within 30 days</p>
          </section>
        </div>
      </div>
    </div>
  );
}
