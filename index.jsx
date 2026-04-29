import {Link} from 'react-router-dom'
import Maincontent from "./maincontent.jsx"
function Homepage({searchTerm,onSearch}){
    const handleInput = (e) => {
        onSearch(e.target.value);
    };
    return(
        <>
        <div className="navbardiv">
            <div className="logodiv">
                <h1><i className="fas fa-bell-concierge"></i> FOOD.PORT</h1>
            </div>
            <div className="searchdiv">
                <div className="searchbar" >
                    <input type="text" placeholder="Search" onInput={handleInput} />
                    <i className="fas fa-search"></i>
                </div>
            </div>
            <div className="accdiv">
                <Link to='/login' className='link'><i className="fas fa-user-circle"></i><br /><span>Login</span></Link>
            </div>
        </div>
        <div className='mainpage'>
         <br />
         <Maincontent searchTerm={searchTerm}/>
         <br></br>
         <br></br>
        </div>
        </>
    );
}
export default Homepage