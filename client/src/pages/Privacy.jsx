export default function Privacy() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <div className="card">
        <div className="flex items-center gap-3 mb-6">
          <div className="text-3xl">📄</div>
          <div>
            <h1 className="text-2xl font-bold text-white">Privacy Policy</h1>
            <p className="text-gray-400 text-sm">Last updated: June 1, 2024 · GDPR & IT Act 2000 Compliant</p>
          </div>
          <span className="ml-auto badge badge-green">🇪🇺 GDPR Compliant</span>
        </div>

        <div className="prose prose-invert max-w-none space-y-8 text-gray-300 text-sm leading-relaxed">
          <section>
            <h2 className="text-lg font-bold text-white mb-2">1. Information We Collect</h2>
            <p>CareerConnect collects the following categories of personal data:</p>
            <ul className="list-disc list-inside space-y-1 text-gray-400 mt-2">
              <li><strong className="text-white">Account data:</strong> Name, email address, password (bcrypt-hashed, never stored in plain text)</li>
              <li><strong className="text-white">Profile data:</strong> Skills, education, work experience, resume (stored securely on AWS S3)</li>
              <li><strong className="text-white">Payment data:</strong> Billing address only. Card numbers are never stored — tokenised by Razorpay (PCI-DSS compliant)</li>
              <li><strong className="text-white">Usage data:</strong> Pages visited, search queries, clicks — used to improve personalisation</li>
              <li><strong className="text-white">Device data:</strong> IP address, browser type, device OS — for security monitoring only</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-2">2. How We Use Your Data</h2>
            <ul className="list-disc list-inside space-y-1 text-gray-400">
              <li>To provide and personalise the CareerConnect service</li>
              <li>To match job seekers with relevant opportunities (AI matching algorithm)</li>
              <li>To process payments and issue invoices</li>
              <li>To send transactional emails (application updates, payment receipts)</li>
              <li>To detect and prevent fraud and security threats</li>
              <li>To analyse platform performance and fix bugs (CRM analytics)</li>
            </ul>
            <p className="mt-2">We <strong className="text-white">do not sell</strong> your personal data to third parties. We do not use your data for profiling outside our platform.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-2">3. Data Security</h2>
            <p>We protect your data using industry-standard security measures:</p>
            <ul className="list-disc list-inside space-y-1 text-gray-400 mt-2">
              <li>All passwords hashed with bcrypt (cost factor 12)</li>
              <li>All data transmitted over HTTPS/TLS 1.3 — no plaintext transmission</li>
              <li>JWT tokens expire after 7 days and are invalidated on logout</li>
              <li>Database access restricted by IP whitelist and VPN</li>
              <li>Quarterly penetration testing by external security firm</li>
              <li>SOC 2 Type II audit in progress (expected Dec 2024)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-2">4. Your Rights (GDPR Article 12-23)</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {[
                ['Right to Access', 'Request a copy of all data we hold about you'],
                ['Right to Rectification', 'Correct any inaccurate data'],
                ['Right to Erasure', '"Right to be forgotten" — delete your account and all associated data'],
                ['Right to Portability', 'Export your data in JSON/CSV format'],
                ['Right to Object', 'Object to processing for marketing purposes'],
                ['Right to Restrict', 'Restrict processing in certain circumstances'],
              ].map(([right, desc]) => (
                <div key={right} className="p-3 bg-white/5 rounded-xl">
                  <p className="text-white font-medium text-sm">{right}</p>
                  <p className="text-gray-400 text-xs mt-0.5">{desc}</p>
                </div>
              ))}
            </div>
            <p className="mt-3">To exercise any right, email <strong className="text-primary-400">privacy@careerconnect.io</strong>. We respond within 30 days as required by GDPR Article 12(3).</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-2">5. Cookies & Tracking</h2>
            <p>We use minimal cookies: session cookies (essential), analytics cookies (opt-out available), and payment cookies (Razorpay). We do not use cross-site tracking or third-party advertising cookies. You can manage preferences via our cookie consent banner.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-2">6. Data Retention</h2>
            <p>We retain your data for as long as your account is active. After account deletion, most data is removed within 30 days. Some data may be retained longer for legal compliance (3 years for financial records under Indian law).</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-2">7. Contact Us</h2>
            <p>Data Protection Officer: <strong className="text-primary-400">dpo@careerconnect.io</strong></p>
            <p>Address: CareerConnect Technologies Pvt. Ltd., 3rd Floor, IndiQube Gamma, Bangalore 560038, India</p>
          </section>
        </div>
      </div>
    </div>
  );
}
