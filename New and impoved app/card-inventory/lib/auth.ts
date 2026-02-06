
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "./firebase";
export const login=(e:string,p:string)=>signInWithEmailAndPassword(auth,e,p);
