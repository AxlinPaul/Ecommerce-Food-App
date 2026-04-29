import { Link } from "react-router-dom";
function Footer() {
  return (
    <>
    <div className="footer">
        <div className="bottomhead">
            <h1> <span>Food.Port</span></h1>
            <p> 2025 | All rights reserved.</p>
        </div>
        <div className="aboutdiv">
            <h3>About Us</h3>
            <Link className='bottomlinks'>Our Story</Link>
            <Link className='bottomlinks'>Mission & Vision</Link>
            <Link className='bottomlinks'>Our Team</Link>
            <Link className='bottomlinks'>Testimonials</Link>
        </div>
        <div className="contactdiv">
            <h3>Contact Us</h3>
            <Link className='bottomlinks'>Gmail.com</Link>
            <Link className='bottomlinks'>Yahoo.com</Link>
            <Link className='bottomlinks'>Outlook.com</Link>
        </div>
        <div className="socialfollowdiv">
            <Link className='bottomlinks'></Link>
            <Link className='bottomlinks'></Link>
            <Link className='bottomlinks'></Link>
            <Link className='bottomlinks'></Link>
        </div>
    </div>
    </>
  );
}

export default Footer