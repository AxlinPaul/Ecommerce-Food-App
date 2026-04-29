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
         <h2>Login</h2>
         <input type="text"  placeholder="Email"/>
         <input type="password" placeholder="Password"/>
         <p>Hello! New user? <Link to ="/signup">Sign up</Link></p>
         <button>Login</button>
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