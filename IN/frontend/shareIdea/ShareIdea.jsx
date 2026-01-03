import api from "../../services/api";
import { useState } from "react";

export default function ShareIdea() {
  const [idea, setIdea] = useState("");

  const submit = async () => {
    await api.post("/ideas", { title: idea });
    alert("Idea Shared");
  };

  return (
    <section>
      <h3>Share Idea</h3>
      <input placeholder="Your Idea" onChange={e => setIdea(e.target.value)} />
      <button onClick={submit}>Share</button>
    </section>
  );
}
