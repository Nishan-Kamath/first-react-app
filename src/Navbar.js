import './App.css';

function Navbar(){
    return(
        <div className="nav">
            <h2>nishan</h2>
            <div className="nav-links">
                <a>home</a>
                <a>about</a>
                <a>projects</a>
            </div>
            <button className="contact-btn"><a>contact</a></button>
        </div>
    )
}

export default Navbar;