import './App.css';

function Card({image, heading, desc, link}){
    return(
        <div className="card">
            <img src={image} alt="Loading.."></img>
            <h3>{heading}</h3>
            <p>{desc}</p>
            <a href={link}><button>link</button></a>
        </div>
    )
}

export default Card;