import { Link } from "react-router-dom";
function Log(){
    return(
<>
 <div className="loginpgdiv">
    <div className="wholelogsetdiv">
        
        <div className="logheaderdiv">
            <h1 className="logheader">Food Port </h1>
        </div>
        <div className="logindiv">
         <h2>Sign Up</h2>
         <input type="text"  placeholder="Email"/>
         <input type="password" placeholder="Password"/>
         <input type="password" placeholder="Confirm Password"/>
         <p> Did you have account? <Link to ="/login">login</Link></p>
         <button>sign up</button>
         <p>or continue using your accounts</p> 
         <div className="socialdiv" >
            <i class="fa-brands fa-google"></i>
            <i class="fa-brands fa-facebook-f"></i>
            <i class="fa-brands fa-microsoft"></i>
         </div>
        </div>
    
    </div>
    
 </div>
</>

    );
}
export default Log