export default function Privacy() {
  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">Privacy Policy</h1>
      
      <div className="prose prose-lg max-w-none">
        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. Information We Collect</h2>
          <p className="text-gray-700 mb-4">
            We collect information that you provide directly to us when using the KP Research Directory:
          </p>
          <ul className="list-disc pl-6 text-gray-700 space-y-2">
            <li>Account information (name, email, password)</li>
            <li>Profile information (research interests, publications, education)</li>
            <li>User-generated content (research submissions, profile updates)</li>
            <li>Usage data (login times, pages viewed)</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. How We Use Your Information</h2>
          <p className="text-gray-700 mb-4">
            Your information is used to:
          </p>
          <ul className="list-disc pl-6 text-gray-700 space-y-2">
            <li>Provide and maintain the research directory service</li>
            <li>Enable collaboration between researchers</li>
            <li>Improve and optimize the platform</li>
            <li>Communicate important updates and notifications</li>
            <li>Ensure security and prevent fraud</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. Information Sharing</h2>
          <p className="text-gray-700 mb-4">
            We do not sell your personal information. We may share your information in the following cases:
          </p>
          <ul className="list-disc pl-6 text-gray-700 space-y-2">
            <li>Public profiles are visible to all platform users as intended</li>
            <li>With your explicit consent</li>
            <li>To comply with legal obligations</li>
            <li>To protect our rights and prevent misuse</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. Data Security</h2>
          <p className="text-gray-700 mb-4">
            We implement appropriate security measures to protect your personal information:
          </p>
          <ul className="list-disc pl-6 text-gray-700 space-y-2">
            <li>Encrypted data transmission (HTTPS)</li>
            <li>Secure password storage with hashing</li>
            <li>Regular security audits and updates</li>
            <li>Access controls and authentication</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. Your Rights</h2>
          <p className="text-gray-700 mb-4">You have the right to:</p>
          <ul className="list-disc pl-6 text-gray-700 space-y-2">
            <li>Access your personal data</li>
            <li>Correct inaccurate information</li>
            <li>Request deletion of your account and data</li>
            <li>Export your data</li>
            <li>Opt-out of non-essential communications</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. Cookies and Tracking</h2>
          <p className="text-gray-700 mb-4">
            We use local storage to maintain your session and preferences. This helps provide a seamless 
            user experience across visits.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">7. Children's Privacy</h2>
          <p className="text-gray-700 mb-4">
            This platform is intended for researchers and academic professionals. We do not knowingly 
            collect information from children under 16.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">8. Changes to Privacy Policy</h2>
          <p className="text-gray-700 mb-4">
            We may update this privacy policy from time to time. We will notify users of significant changes 
            via email or platform notifications.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">9. Contact Us</h2>
          <p className="text-gray-700 mb-4">
            If you have questions about this privacy policy or your data, contact us at:
          </p>
          <ul className="list-none pl-0 text-gray-700 space-y-2">
            <li>Email: <a href="mailto:privacy@kpresearch.edu.pk" className="text-indigo-600 hover:text-indigo-800">privacy@kpresearch.edu.pk</a></li>
            <li>Phone: <a href="tel:+923001234567" className="text-indigo-600 hover:text-indigo-800">+92 300 1234567</a></li>
          </ul>
        </section>

        <div className="mt-12 pt-6 border-t border-gray-200">
          <p className="text-sm text-gray-500">
            Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
      </div>
    </div>
  )
}
