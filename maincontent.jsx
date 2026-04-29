import React, { useEffect, useState } from "react";
import axios from "axios";

import { Link } from 'react-router-dom';
function Maincontent( {searchTerm}){
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    axios
      .get(`https://dummyjson.com/recipes`)
      .then((result) => {
          setRecipes(result.data.recipes);
      })
      .catch((e) => {
        console.error("Error Fetching ", e);
      });
      }, []);
      const filteredRecipies = recipes.filter((recipe) =>
    recipe.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  return (
    <div className="maincontentdiv">
        {filteredRecipies.map((p)=>(
          <div className="contentdiv" key={p.id}>
            <img src={p.image} alt="" />
            <div className="itemdiv">
            <h3>{p.name}</h3>
            <p>Rating ({p.rating})
              <div>
                <i className="fas fa-star rated"></i>
                <i className="fas fa-star rated"></i>
                <i className="fas fa-star rated"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
              </div>
            </p>
            <h3>₹ {p.caloriesPerServing-1}</h3>
            </div>
            <div className="btndiv">
            <Link to={`/recipes/${p.id}`} className="see">See details</Link>
            
            <button>Order now</button>
          </div>
          </div>
        ))}
    </div>
  );
};

export default Maincontent;