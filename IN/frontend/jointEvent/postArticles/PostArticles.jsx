import api from "../../services/api";
import { useState } from "react";

export default function PostArticle() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const submit = async () => {
    await api.post("/articles", { title, content, author: "Volunteer" });
    alert("Article Posted");
  };

  return (
    <section>
      <h3>Post Article</h3>
      <input placeholder="Title" onChange={e => setTitle(e.target.value)} />
      <textarea placeholder="Content" onChange={e => setContent(e.target.value)} />
      <button onClick={submit}>Publish</button>
    </section>
  );
}
