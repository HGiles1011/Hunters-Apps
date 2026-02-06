
"use client";
import { useState } from "react";
import { addCard } from "@/lib/cards";

export default function CardForm(){
  const [player,setPlayer]=useState("");

  async function save(){
    await addCard({
      playerName:player,
      sport:"Baseball",
      year:2024,
      setName:"Topps Chrome",
      parallel:"Base",
      auto:false,
      patch:false,
      graded:false,
      listed:false,
      purchase:{price:0,date:new Date().toISOString(),boughtFrom:"",seller:"",lotNumber:Date.now()},
      sale:{}
    });
    alert("Saved");
  }

  return (
    <div>
      <input placeholder="Player Name" onChange={e=>setPlayer(e.target.value)}/>
      <button onClick={save}>Save</button>
    </div>
  )
}
