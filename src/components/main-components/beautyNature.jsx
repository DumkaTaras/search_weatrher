import React, { useState, useEffect } from "react";
import "./beautyNature.css";

const API = "55126550-069b1cf1393a8c93bb5f4b3c6";

export const Nature = () => {
  const [nature, setNature] = useState([]);
  const [loading, setLoading] = useState(false);
  const [slicefrom, setSlicefrom] = useState(8);
  const [sliceto, setSliceto] = useState(13);
  
  useEffect(() => {
    setLoading(true);
    fetch(
      `https://pixabay.com/api/?key=${API}&q=nature&image_type=photo&per_page=20`,
    )
      .then((response) => response.json())
      .then((data) => {
        const hits = data.hits || [];
        setNature(hits);
        const count = hits.length;
        if (count >= 5) {
          const center = Math.floor(count / 2);
          const from = Math.max(0, center - 2);
          const to = from + 5;
          setSlicefrom(from);
          setSliceto(to);
        } else {
          setSlicefrom(0);
          setSliceto(count);
        }
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setLoading(false);
      });
  }, []);

  const handleAdd = (id) => {
    for (let i = 0; i < nature.slice(slicefrom, sliceto).length; i++) {
        if (nature.slice(slicefrom, sliceto)[i].id === id) {
            if((i+1)<3){
                if(slicefrom===0||slicefrom===1){
                    break;
                }
                let newSlice = 3-(i+1)
                setSlicefrom(slicefrom-newSlice);
                setSliceto(sliceto-newSlice);
            }
            else if((i+1)>3){
                if(sliceto===20||sliceto===19){
                    break;
                }
                let newSlice = (i+1)-3
                setSlicefrom(slicefrom+newSlice);
                setSliceto(sliceto+newSlice);
            }
        }
    }
  };

  const handleClssname = (id) => {
    for (let i = 0; i < nature.slice(slicefrom, sliceto).length; i++) {
        if (nature.slice(slicefrom, sliceto)[i].id === id) {
           if((i+1)==2){
            return "near-left";
           }
           else if((i+1)==4){
            return "near-right";
           }
              else if((i+1)==3){
                return "active";
              }
                else if((i+1)<2){
                    return "far-left";
                }
                else if((i+1)>4){
                    return "far-right";
                }
        }
    }
  };

  return (
    <div className="nature-background">
      <h3>Beautiful nature</h3>
      {nature !== [] && (
        <ul className="nature">
          {nature.slice(slicefrom, sliceto).map((el) => (
            <li key={el.id} className={handleClssname(el.id)}
            onClick={()=>{handleAdd(el.id)}}>
              <img src={el.webformatURL} alt="logo" />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
