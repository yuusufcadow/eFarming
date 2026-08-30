
import ProjectsHero from '../components/projects/ProjectsHero'
import ProjectStats from '../components/projects/ProjectStats'
import ProjectsGrid from '../components/projects/ProjectsGrid'
import ProjectsCTA from '../components/projects/ProjectsCTA'
import Footer from '../components/Footer'

function Projects() {
  return (
    <div>
        <ProjectsHero/>
        <ProjectsGrid/>
        <ProjectsCTA/>
        <ProjectStats/>
        <Footer/>
    </div>
  )
}

export default Projects