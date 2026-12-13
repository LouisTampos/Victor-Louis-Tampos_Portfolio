export default function ProjectCaseStudy() {
  return (
    <section className="py-16 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Project Category */}
        <p className="text-sm font-semibold uppercase tracking-widest text-blue-500">
          Workflow Automation
        </p>

        {/* Project Name */}
        <h1 className="text-4xl md:text-5xl font-bold mt-4">
          Business Inquiry Automation
        </h1>

        {/* Project Summary */}
        <p className="text-lg text-gray-600 mt-6 max-w-3xl">
          An automated business inquiry management system built with n8n. It
          receives customer inquiries, validates information, routes leads,
          updates Google Sheets, and sends automated email notifications.
        </p>

        {/* Technologies */}
        <div className="mt-8">
          <h2 className="text-sm font-semibold uppercase tracking-wide">
            Technologies Used
          </h2>

          <div className="flex flex-wrap gap-3 mt-4">
            {['n8n', 'Docker', 'Webhooks', 'Google Sheets', 'Gmail'].map(
              (technology) => (
                <span
                  key={technology}
                  className="px-4 py-2 rounded-full bg-gray-100 text-sm"
                >
                  {technology}
                </span>
              ),
            )}
          </div>
        </div>

        {/* GitHub Repository */}
        <div className="mt-8">
          <a
            href="https://github.com/LouisTampos/Business-inquiry-automation-n8n"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-6 py-3 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
          >
            View GitHub Repository →
          </a>
        </div>

        {/* Problem */}
        <div className="mt-20">
          <h2 className="text-2xl font-bold">The Problem</h2>

          <p className="text-gray-600 mt-4 leading-relaxed max-w-3xl">
            Businesses receive customer inquiries through online forms, but
            managing these inquiries manually can lead to missing information,
            inconsistent records, delayed responses, and missed business
            opportunities.
          </p>

          <p className="text-gray-600 mt-4 leading-relaxed max-w-3xl">
            Without a structured process, business owners may struggle to
            validate incoming information, organize leads, identify inquiries
            that need manual review, and keep track of customer communications.
          </p>
        </div>

        {/* Target Users */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold">Target Users</h2>

          <p className="text-gray-600 mt-4 leading-relaxed max-w-3xl">
            This automation is designed for small businesses and service-based
            companies that receive customer inquiries through online forms.
          </p>

          <ul className="mt-6 space-y-3 text-gray-600 list-disc pl-6">
            <li>Small business owners managing customer inquiries.</li>
            <li>Sales teams responsible for handling incoming leads.</li>
            <li>Administrative staff organizing customer information.</li>
            <li>
              Service providers who need a structured inquiry management
              process.
            </li>
          </ul>
        </div>

        {/* Solution */}
        <div className="mt-20">
          <h2 className="text-2xl font-bold">The Solution</h2>

          <p className="text-gray-600 mt-4 leading-relaxed max-w-3xl">
            I built an automated business inquiry management workflow using n8n
            to organize incoming customer submissions, validate information,
            route leads, and automate important email communications.
          </p>

          <p className="text-gray-600 mt-4 leading-relaxed max-w-3xl">
            When a customer submits an inquiry, a webhook receives the
            information. The workflow then normalizes the submitted fields and
            checks whether all required information is present.
          </p>

          <p className="text-gray-600 mt-4 leading-relaxed max-w-3xl">
            Valid inquiries are recorded in the main Google Sheets lead tracker,
            and customers receive an automated acknowledgement email. The
            business owner also receives a notification about the new lead.
          </p>

          <p className="text-gray-600 mt-4 leading-relaxed max-w-3xl">
            Incomplete submissions are routed for manual review and recorded in
            a separate review log. The business owner receives a notification so
            the submission can be checked and followed up.
          </p>

          <p className="text-gray-600 mt-4 leading-relaxed max-w-3xl">
            Email delivery errors are handled through dedicated error logging,
            helping the business identify communication failures that require
            attention.
          </p>
        </div>

        {/* Workflow Architecture */}
        <section className="mt-16">
          <h2 className="text-3xl font-bold mb-6">Workflow Architecture</h2>

          <p className="text-gray-400 leading-relaxed mb-8">
            The automation uses an n8n workflow to receive, normalize, validate,
            and route business inquiries. Based on the validation result,
            inquiries follow either the valid lead path or the manual review
            path.
          </p>

          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold mb-2">1. Webhook Trigger</h3>
              <p className="text-gray-400 leading-relaxed">
                Receives incoming customer inquiry data through an HTTP webhook.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2">
                2. Data Normalization
              </h3>
              <p className="text-gray-400 leading-relaxed">
                Uses the Edit Fields node to clean and standardize customer
                information, including names, email addresses, service requests,
                and messages.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2">
                3. Required Field Validation
              </h3>
              <p className="text-gray-400 leading-relaxed">
                An IF node checks whether the required customer information is
                present before processing the inquiry.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2">
                4. Valid Lead Branch
              </h3>
              <p className="text-gray-400 leading-relaxed">
                Valid inquiries are recorded in the main Google Sheets lead
                tracker. The customer receives an acknowledgement email, and the
                business owner receives a new lead notification.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2">
                5. Manual Review Branch
              </h3>
              <p className="text-gray-400 leading-relaxed">
                Inquiries with missing required information are recorded in a
                separate Google Sheets Review Log. The business owner receives a
                notification so the inquiry can be reviewed manually.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2">
                6. Email Error Logging
              </h3>
              <p className="text-gray-400 leading-relaxed">
                If a customer acknowledgement email fails, the workflow captures
                the error and records it in the Email Errors tab for
                troubleshooting.
              </p>
            </div>
          </div>
        </section>

        {/* Your Contribution */}
        <section className="mt-16">
          <h2 className="text-3xl font-bold mb-6">My Contribution</h2>

          <p className="text-gray-400 leading-relaxed mb-8">
            I designed, configured, tested, and documented this business inquiry
            automation workflow using n8n and integrated business tools.
          </p>

          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold mb-2">
                Workflow Design and Development
              </h3>
              <p className="text-gray-400 leading-relaxed">
                Designed the automation workflow, configured the webhook
                trigger, normalized incoming customer data, and implemented
                conditional validation and inquiry routing.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2">
                Data Management and Integrations
              </h3>
              <p className="text-gray-400 leading-relaxed">
                Configured Google Sheets integrations for lead tracking, manual
                review records, and email error logging. Integrated Gmail for
                customer acknowledgements and business owner notifications.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2">
                Testing and Error Handling
              </h3>
              <p className="text-gray-400 leading-relaxed">
                Tested valid and incomplete customer inquiries, verified
                conditional routing, tested email delivery, and configured error
                handling to capture failed acknowledgement emails.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2">Documentation</h3>
              <p className="text-gray-400 leading-relaxed">
                Documented the business requirements, project scope, workflow
                design, test plan, setup instructions, and operational
                procedures.
              </p>
            </div>
          </div>
        </section>

        {/* Technologies Used */}
        <section className="mt-16">
          <h2 className="text-3xl font-bold mb-6">Technologies Used</h2>

          <p className="text-gray-400 leading-relaxed mb-8">
            This project combines workflow automation, data management, and
            email integration to streamline business inquiry processing.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-xl font-semibold mb-2">n8n</h3>
              <p className="text-gray-400 leading-relaxed">
                Workflow automation platform used to build the automation logic,
                connect services, validate incoming data, and route inquiries.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2">Webhooks</h3>
              <p className="text-gray-400 leading-relaxed">
                Used as the workflow entry point to receive customer inquiry
                data through HTTP requests.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2">Google Sheets</h3>
              <p className="text-gray-400 leading-relaxed">
                Used for lead tracking, manual review records, and email error
                logging.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2">Gmail</h3>
              <p className="text-gray-400 leading-relaxed">
                Integrated to send customer acknowledgement emails and business
                owner notifications, with failed acknowledgement emails routed
                to error logging.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2">Docker</h3>
              <p className="text-gray-400 leading-relaxed">
                Used to run a local self-hosted n8n development environment in a
                container.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2">PowerShell</h3>
              <p className="text-gray-400 leading-relaxed">
                Used to send HTTP POST requests to the webhook for workflow
                testing.
              </p>
            </div>
          </div>
        </section>

        {/* Reliability and Testing */}
        <section className="mt-16">
          <h2 className="text-3xl font-bold mb-6">Reliability and Testing</h2>

          <p className="text-gray-400 leading-relaxed mb-8">
            The workflow was tested with different inquiry scenarios to verify
            data validation, conditional routing, email delivery, and error
            handling.
          </p>

          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold mb-2">Input Validation</h3>
              <p className="text-gray-400 leading-relaxed">
                Required fields are checked before an inquiry enters the valid
                lead processing path. Incomplete submissions are redirected to
                manual review instead of being processed as valid leads.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2">
                Conditional Routing
              </h3>
              <p className="text-gray-400 leading-relaxed">
                Tested valid and incomplete inquiries to verify that each
                submission follows the appropriate workflow branch.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2">
                Email Delivery Testing
              </h3>
              <p className="text-gray-400 leading-relaxed">
                Tested customer acknowledgement emails and business owner
                notifications to verify that messages are sent to their intended
                recipients.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2">
                Error Handling and Logging
              </h3>
              <p className="text-gray-400 leading-relaxed">
                Configured email error handling to capture failed customer
                acknowledgement attempts. Error details are recorded in a
                dedicated Google Sheets Email Errors tab for review and
                troubleshooting.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2">Test Scenarios</h3>
              <ul className="list-disc pl-6 text-gray-400 space-y-2">
                <li>Valid customer inquiry submission.</li>
                <li>Inquiry with missing required information.</li>
                <li>Manual review notification.</li>
                <li>Successful customer acknowledgement.</li>
                <li>Failed acknowledgement email and error logging.</li>
                <li>Business owner notification.</li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </section>
  )
}
