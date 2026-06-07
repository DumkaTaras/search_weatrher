import React,{useState} from "react";

import { Search_Weather } from "./main-components/search_Weather";
import { Render_Weather_Card } from "./main-components/render_weather_card";
import { Pets } from "./main-components/pets";
import { Nature } from "./main-components/beautyNature";

import "./main.css";

export const Main = ()=>{
    return(
        <>
        <Search_Weather/>
        <Render_Weather_Card/>
        {window.innerWidth > 1200 && (
            <>
                <Pets/>
                <Nature/>
            </>
        )}
        </>
    )
}