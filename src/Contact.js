import './App.css';
import { useState } from 'react';

function Contact(){

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [mobile, setMobile] = useState("");
    const [message, setMessage] = useState("");

    const handleSubmit = (e)=>{
        e.preventDefault();
        
        setMessage(`Hello ${name}, our team will reach your given mail ${email} within 24 working hours!!`);
    }

    return(
        <div className='contact'>
            <h3>Let's Build Something<br></br> <span>Amazing Together</span></h3>
            <p>Have a project in mind?<br></br> Looking for expert consultation? <br></br>We're here to help transform your ideas into reality.</p>
            <form onClick={handleSubmit}>
                <input type="text" placeholder="enter your name" value={name} onChange={(e)=>setName(e.target.value)}></input>
                <input type="email" placeholder='enter your email id' value={email} onChange={(e)=>setEmail(e.target.value)}></input>
                <input type="text" placeholder='enter your mobile number'value={mobile} onChange={(e)=>setMobile(e.target.value)}></input>
                <input type="submit" value="submit" className='submit' placeholder="submit"></input>
            </form>
            {message &&
                <h4>{message}</h4>
            }

        </div>
    )
}

export default Contact;