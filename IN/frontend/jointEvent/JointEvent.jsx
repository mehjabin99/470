import api from "../../services/api";
import { useState } from "react";

export default function JointEvent() {
  const [title, setTitle] = useState("");

  const create = async () => {
    await api.post("/events", { title });
    alert("Event Created");
  };

  return (
    <section>
      <h3>Join Event</h3>
      <input placeholder="Event Name" onChange={e => setTitle(e.target.value)} />
      <button onClick={create}>Create Event</button>
    </section>
  );
}
