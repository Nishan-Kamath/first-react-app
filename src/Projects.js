import './App.css';
import Card from './Card';
import image from './assets/hero.jpg';

function Projects(){
    return(
        <div className="projects">
            <Card
                image={image}
                heading="Dowry detection System"
                desc="Empowering businesses with innovative digital solutions. From restaurant management to civic engagement platforms, we build technology that drives real impact."
                link="#"
            />
            <Card
                image={image}
                heading="Dowry detection System"
                desc="Empowering businesses with innovative digital solutions. From restaurant management to civic engagement platforms, we build technology that drives real impact."
                link="#"
            />
            <Card
                image={image}
                heading="Dowry detection System"
                desc="Empowering businesses with innovative digital solutions. From restaurant management to civic engagement platforms, we build technology that drives real impact."
                link="#"
            />
        </div>
    )
}

export default Projects;