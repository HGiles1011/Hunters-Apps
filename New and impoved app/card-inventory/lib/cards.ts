
import { collection,addDoc,getDocs } from "firebase/firestore";
import { db } from "./firebase";

const ref=collection(db,"cards");

export async function addCard(card:any){
  await addDoc(ref,{...card,createdAt:new Date()});
}

export async function getCards(){
  const snap=await getDocs(ref);
  return snap.docs.map(d=>({id:d.id,...d.data()}));
}
