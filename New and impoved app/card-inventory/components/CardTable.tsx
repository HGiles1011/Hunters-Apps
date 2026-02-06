
"use client";
import { useEffect,useState } from "react";
import { getCards } from "@/lib/cards";

export default function CardTable(){
  const [cards,setCards]=useState([]);
  useEffect(()=>{ getCards().then(setCards)},[]);

  return (
    <table>
      <thead><tr><th>Player</th><th>Set</th></tr></thead>
      <tbody>
        {cards.map((c:any)=>(
          <tr key={c.id}>
            <td>{c.playerName}</td>
            <td>{c.setName}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
