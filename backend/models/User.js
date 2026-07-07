import { getFirestore, doc, setDoc } from "firebase/firestore";

const db = getFirestore();

await setDoc(doc(db, "users", user.uid), {
  email: user.email,
  zipcode: zipcode || "",
  role: "patient",
  createdAt: Date.now(),
});

