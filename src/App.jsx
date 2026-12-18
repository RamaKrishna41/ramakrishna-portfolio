import './App.css'
import ProjectCard from './components/ProjectCard'

const projects = [
  {
    title: 'Portfolio website',
    description: 'A personal portfolio website built with React and Vite.',
    href: 'https://github.com/RamaKrishna41/ramakrishna-portfolio',
  },
  {
    title: 'Django Blog deployment',
    description: 'Deployment setup for a Django blog application on AWS EC2.',
    href: 'https://github.com/RamaKrishna41/cicd_django',
  },
]

function ProjectCard({ title, description, href }) {
  return (
    <article className="project-card">
      <h3>{title}</h3>
      <p>{description}</p>
      <a href={href} target="_blank" rel="noreferrer">
        View source
      </a>
    </article>
  )
}

function App() {
  return (
    <>
      <header className="site-header">
        <a className="site-name" href="#home">
          Rama Krishna Gonuguntla
        </a>

        <nav aria-label="Main navigation">
          <a href="#projects">Projects</a>
          <a href="#resume">Resume</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section id="home" className="hero">
          <p className="eyebrow">Cloud-focused developer</p>
          <h1>Hi, I’m Rama Krishna Gonuguntla.</h1>
          <p>I build software with cloud technology.</p>
          <a href="#projects">Explore my projects</a>
        </section>

        <section id="projects">
          <h2>Projects</h2>
          <div className="projects-grid">
            {projects.map((project) => (
              <ProjectCard
                key={project.title}
                title={project.title}
                description={project.description}
                href={project.href}
              />
            ))}
          </div>
        </section>

        <section id="resume">
          <h2>Resume</h2>
          <p>I’ll add experience and skills here.</p>
        </section>

        <section id="contact">
          <h2>Contact</h2>
          <a
            href="https://github.com/RamaKrishna41"
            target="_blank"
            rel="noreferrer"
          >
            GitHub profile
          </a>
        </section>
      </main>
    </>
  )
}

export default App