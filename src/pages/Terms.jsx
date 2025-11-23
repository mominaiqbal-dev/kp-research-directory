export default function Terms() {
  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">Terms & Conditions</h1>
      
      <div className="prose prose-lg max-w-none">
        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. Acceptance of Terms</h2>
          <p className="text-gray-700 mb-4">
            By accessing and using the KP Research Directory platform, you acknowledge that you have read, understood, 
            and agree to be bound by these Terms and Conditions.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. User Accounts</h2>
          <p className="text-gray-700 mb-4">
            Users must register with accurate information. You are responsible for maintaining the confidentiality 
            of your account credentials and for all activities under your account.
          </p>
          <ul className="list-disc pl-6 text-gray-700 space-y-2">
            <li>Admin accounts have full access to manage researchers and publications</li>
            <li>Researcher accounts can add and manage their own profiles and publications</li>
            <li>Viewer accounts have read-only access to the directory</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. Content Guidelines</h2>
          <p className="text-gray-700 mb-4">
            All content submitted to the platform must be:
          </p>
          <ul className="list-disc pl-6 text-gray-700 space-y-2">
            <li>Accurate and truthful</li>
            <li>Properly attributed and not infringing on intellectual property rights</li>
            <li>Professional and respectful</li>
            <li>Relevant to academic and research purposes</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. Prohibited Activities</h2>
          <p className="text-gray-700 mb-4">Users shall not:</p>
          <ul className="list-disc pl-6 text-gray-700 space-y-2">
            <li>Submit false or misleading information</li>
            <li>Attempt to gain unauthorized access to other accounts</li>
            <li>Upload malicious content or code</li>
            <li>Use the platform for commercial purposes without permission</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. Data Accuracy</h2>
          <p className="text-gray-700 mb-4">
            While we strive to maintain accurate information, users are responsible for verifying the accuracy 
            of research data and publications before use.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. Termination</h2>
          <p className="text-gray-700 mb-4">
            We reserve the right to suspend or terminate accounts that violate these terms or engage in 
            inappropriate behavior.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">7. Changes to Terms</h2>
          <p className="text-gray-700 mb-4">
            We may update these terms periodically. Continued use of the platform constitutes acceptance of 
            any changes.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">8. Contact</h2>
          <p className="text-gray-700 mb-4">
            For questions about these terms, please contact us at{' '}
            <a href="mailto:info@kpresearch.edu.pk" className="text-indigo-600 hover:text-indigo-800">
              info@kpresearch.edu.pk
            </a>
          </p>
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
