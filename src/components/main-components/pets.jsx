import React, { useState, useEffect,useMemo } from "react";

const API = "55126550-069b1cf1393a8c93bb5f4b3c6";
export const Pets = () => {
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [more,setMore] = useState(4)
  const [text,setText] = useState("Show more")


  useMemo(() => {
    fetch(`https://pixabay.com/api/?key=${API}&q=pets&image_type=photo&per_page=12`)
      .then((response) => response.json())
      .then((data) => {
        setPets(data.hits || []);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setError(error.message || "Failed to load pets");
        setLoading(false);
      });
  }, []);


  if (loading) {
    return (
      <div className="pets">
        <h3>Interacting with our pets</h3>
        <div className="pets-box">
          <p>Loading pets...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="pets">
        <h3>Interacting with our pets</h3>
        <div className="pets-box">
          <p>Error loading pets: {error}</p>
        </div>
      </div>
    );
  }

  const hendleAdd = () =>{
    if(more<8){
        setMore(more+4);
    }
    else if(more==8){
        setMore(more+4);
        setText("Hide");  
    }
    else{
        setMore(4);
        setText("Show more")
    }


  }
  return (
    <div className="pets">
      <h3>Interacting with our pets</h3>
      <div className="pets-box">
        <ul>
          {pets.slice(0,more).map((pet, index) => (
            <li key={pet.id || index}>
              <img src={pet.webformatURL} alt={`pet${index + 1}`} />
              <p>{pet.tags}</p>
            </li>
          ))}
        </ul>
      </div>
      <button onClick={()=>{
        hendleAdd()
        }}>{text}</button>
    </div>
  );
};