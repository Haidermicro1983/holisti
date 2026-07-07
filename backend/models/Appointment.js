import { getFirestore, collection, addDoc, serverTimestamp } from "firebase/firestore";

const db = getFirestore();

await addDoc(collection(db, "appointments"), {
  uid,
  date,
  time,
  type,
  status: "scheduled",
  paymentId,
  createdAt: serverTimestamp(),
});