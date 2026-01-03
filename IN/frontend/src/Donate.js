import axios from "axios";
export default function Donate(){
  const donate = async () => {
    await axios.post("http://localhost:5000/api/donate",
      {amount:500},
      {headers:{Authorization:localStorage.getItem("token")}}
    );
  };
  return <button onClick={donate}>Donate</button>;
}