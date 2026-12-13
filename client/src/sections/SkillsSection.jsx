const skillGroups = [
  {
    title: 'Programming Languages',
    skills: ['JavaScript', 'Python'],
  },
  {
    title: 'Frontend Development',
    skills: ['HTML', 'CSS', 'React', 'Tailwind CSS'],
  },
  {
    title: 'Backend & APIs',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'JSON', 'Webhooks'],
  },
  {
    title: 'AI & Automation',
    skills: ['n8n', 'Workflow Automation', 'AI Integrations'],
  },
  {
    title: 'Databases',
    skills: ['MongoDB', 'Supabase'],
  },
  {
    title: 'Developer Tools',
    skills: ['Git', 'GitHub', 'VS Code', 'Postman'],
  },
]

export default function SkillsSection() {
  return (
    <section id="skills" className="bg-gray-50 px-6 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-gray-500">
            My Expertise
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Skills & Technologies
          </h2>

          <p className="mt-4 max-w-2xl text-gray-600">
            Technologies I use and continue to develop through practical
            projects and hands-on learning.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="rounded-xl border border-gray-200 bg-white p-6"
            >
              <h3 className="mb-5 text-lg font-bold text-gray-900">
                {group.title}
              </h3>

              <ul className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-lg bg-gray-100 px-3 py-2 text-sm text-gray-700"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
