import './App.css';
import instalogo from './assets/instagram.png';
import linkedinlogo from './assets/linkedin.png';

function Footer(){
    return(
        <div className="footer">
            <div>
                <h4>nishan</h4>
                <div className="footer-logo">
                    <a href="https://www.algoorbit.in"><img src={instalogo}></img></a>
                    <a href="https://www.algoorbit.in"><img src={linkedinlogo}></img></a>
                    <a href="https://www.algoorbit.in"><img src={instalogo}></img></a>
                    <a href="https://www.algoorbit.in"><img src={linkedinlogo}></img></a>
                </div>
            </div>
            <div className="footer-links">
                    <a href="#">home</a>
                    <a href="#">about</a>
                    <a href="#">contact</a>
            </div>
            <div className="footer-links">
                    <a href="#">privacy policy</a>
                    <a href="#">Terms of Service</a>
            </div>
        </div>
    )
}

export default Footer;