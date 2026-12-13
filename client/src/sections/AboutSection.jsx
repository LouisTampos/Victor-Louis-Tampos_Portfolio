export default function AboutSection() {
  return (
    <section id="about" className="bg-white px-6 py-20 sm:py-24">
      <div className="mx-auto max-w-4xl">
        <div className="mb-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-gray-500">
            About Me
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Building practical digital solutions
          </h2>
        </div>

        <div className="space-y-5 text-base leading-relaxed text-gray-600 sm:text-lg">
          <p>
            I'm an AI Automation Specialist and MERN Stack Developer focused on
            building practical software solutions.
          </p>

          <p>
            I enjoy working with JavaScript, React, APIs, n8n, Node.js, and
            other automation tools to create applications that solve real-world
            problems.
          </p>
        </div>

        <div className="mt-12">
          <h3 className="mb-5 text-xl font-bold text-gray-900">
            Technologies I use
          </h3>

          <ul className="flex flex-wrap gap-3">
            {[
              'JavaScript',
              'React',
              'n8n',
              'Express.js',
              'MongoDB',
              'APIs',
              'Webhooks',
              'Tailwind CSS',
            ].map((technology) => (
              <li
                key={technology}
                className="rounded-lg border border-gray-200 bg-gray-50 px-4 py-2 text-sm font-medium text-gray-700"
              >
                {technology}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
