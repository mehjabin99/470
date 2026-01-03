import axios from "axios";
export default function Login(){
  const login = async () => {
    const res = await axios.post("http://localhost:5000/api/auth/login",{
      email:"test@mail.com",password:"123456"
    });
    localStorage.setItem("token",res.data.token);
  };
  return <button onClick={login}>Login</button>;
}