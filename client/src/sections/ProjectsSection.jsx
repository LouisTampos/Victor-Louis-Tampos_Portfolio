import SectionHeading from '../components/SectionHeading'
import ProjectList from '../components/ProjectList'

export default function ProjectsSection() {
  return (
    <section id="projects" className="bg-gray-50 px-6 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="MY WORK"
          title="Selected Projects"
          description="A collection of practical projects I've built while learning software development and AI automation."
        />

        <div className="mt-12">
          <ProjectList />
        </div>
      </div>
    </section>
  )
}
