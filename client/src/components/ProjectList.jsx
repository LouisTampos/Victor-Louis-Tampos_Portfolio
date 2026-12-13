const projects = [
  {
    id: 'business-inquiry',
    title: 'Business Inquiry Automation',
    description:
      'An automated lead management workflow that receives business inquiries, validates submissions, logs leads, and sends email notifications.',
    technologies: ['n8n', 'Webhooks', 'Google Sheets', 'Gmail'],
  },
  {
    id: 'api-explorer',
    title: 'API Explorer',
    description:
      'A JavaScript application for exploring REST APIs with HTTP error handling, timeout protection, and automatic retries.',
    technologies: ['JavaScript', 'Node.js', 'REST API', 'Fetch API'],
  },
  {
    id: 'data-cleaning',
    title: 'Data Cleaning Kit',
    description:
      'A data processing project that cleans records, identifies invalid entries, and separates records requiring manual review.',
    technologies: ['JavaScript', 'Node.js', 'Data Validation'],
  },
]

function ProjectList() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <article
          key={project.id}
          className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
        >
          <h3 className="text-xl font-bold text-gray-900">{project.title}</h3>

          <p className="mt-4 text-sm leading-relaxed text-gray-600">
            {project.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700"
              >
                {technology}
              </span>
            ))}
          </div>
        </article>
      ))}
    </div>
  )
}

export default ProjectList
