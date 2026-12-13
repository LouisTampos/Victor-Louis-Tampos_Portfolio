export default function HeroSection() {
  return (
    <section
      id="home"
      className="flex min-h-[80vh] flex-col items-center justify-center px-6 py-20 text-center"
    >
      <p className="mb-3 text-lg font-medium text-gray-500">Hello, I am</p>

      <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl md:text-7xl">
        Victor Louis Tampos
      </h1>

      <h2 className="mt-5 text-xl font-semibold text-gray-700 sm:text-2xl">
        AI Automation Specialist | MERN Stack Developer
      </h2>

      <p className="mt-6 max-w-2xl text-base leading-relaxed text-gray-600 sm:text-lg">
        I build practical web applications and AI automation solutions to solve
        real-world problems.
      </p>

      <a
        href="#projects"
        className="mt-8 rounded-lg bg-gray-900 px-7 py-3 font-semibold text-white transition hover:bg-gray-700"
      >
        View My Projects
      </a>
    </section>
  )
}
