import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import Counters from "./counter";

function recipe() {
  const [recipes, setProduct] = useState(null); 
  const  {id}=useParams();

  useEffect(() => {
    axios
      .get(`https://dummyjson.com/recipes/${id}`)
      .then((res) => setProduct(res.data))        
      .catch((err) => console.error("Error fetching product:", err));
  }, []);

  if (!recipes) return <p>Loading…</p>;           

  return (
    <div className="srecipediv">
      <div className="recipecontentsdiv">
        <div className="reimgdiv">
        <img src={recipes.image} alt={recipes.title} />
        </div>
          
        <div className="itemdetaildiv">
        <h3>{recipes.name}</h3>
        <p style={{width:'70%',textAlign:'center'}}>{recipes.ingredients}</p>
        <p>
          Rating ({recipes.rating})
          <div>
            <i className="fas fa-star rated"></i>
            <i className="fas fa-star rated"></i>
            <i className="fas fa-star rated"></i>
            <i className="fas fa-star"></i>
            <i className="fas fa-star"></i>
          </div>
        </p>

        <h3>₹ {recipes.caloriesPerServing-1}</h3>
        
        <div className="btns">
            <div className="counterdiv">
                <Counters />
            </div>
            <button className="button">Order now</button>
        
        </div>
        
        </div>
      </div>
    </div>
  );
}

export default recipe ;