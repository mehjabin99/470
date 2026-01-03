import api from "../../services/api";
import { useState } from "react";

export default function DonateFunds() {
  const [amount, setAmount] = useState("");

  const donate = async () => {
    await api.post("/donations", { amount });
    alert("Donation Successful");
  };

  return (
    <section>
      <h3>Donate Funds</h3>
      <input placeholder="Amount" onChange={e => setAmount(e.target.value)} />
      <button onClick={donate}>Donate</button>
    </section>
  );
}
