const services = [
  {
    title: 'Business Workflow Automation',
    description:
      'Automating repetitive business processes, managing inquiries, and connecting different applications through workflow automation.',
    tools: ['n8n', 'Webhooks', 'APIs'],
  },
  {
    title: 'API Integration',
    description:
      'Connecting applications and services through APIs to exchange data and improve business workflows.',
    tools: ['REST APIs', 'JavaScript', 'JSON'],
  },
  {
    title: 'Data Processing & Validation',
    description:
      'Building solutions that clean, validate, organize, and process structured data.',
    tools: ['JavaScript', 'Python', 'SQL'],
  },
  {
    title: 'Full-Stack Web Development',
    description:
      'Developing responsive web applications with modern frontend and backend technologies.',
    tools: ['React', 'Node.js', 'Express.js', 'MongoDB'],
  },
]

export default function ServicesSection() {
  return (
    <section id="services" className="bg-white px-6 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-gray-500">
            What I Offer
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Services & Solutions
          </h2>

          <p className="mt-4 max-w-2xl text-gray-600">
            Practical digital solutions focused on improving workflows,
            connecting systems, and building useful applications.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {services.map((service) => (
            <article
              key={service.title}
              className="rounded-xl border border-gray-200 bg-gray-50 p-6 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <h3 className="mb-3 text-xl font-bold text-gray-900">
                {service.title}
              </h3>

              <p className="mb-6 leading-relaxed text-gray-600">
                {service.description}
              </p>

              <ul className="flex flex-wrap gap-2">
                {service.tools.map((tool) => (
                  <li
                    key={tool}
                    className="rounded-lg bg-white px-3 py-2 text-sm font-medium text-gray-700"
                  >
                    {tool}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
