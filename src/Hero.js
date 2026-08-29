import './App.css';
import hero from './assets/hero.jpg';

function Hero(){
    return(
        <div className="hero">
            <div className="left-hero">
                <img src={hero} alt="loading.."></img>
            </div>
            <div className="right-hero">
                <h3>We Are <span>Algo Orbit</span></h3>
                <p>Transforming businesses through innovative technology solutions, strategic consulting, and continuous partnership.</p>
                <button>Get In Touch</button>
            </div>
        </div>
    )
}

export default Hero;