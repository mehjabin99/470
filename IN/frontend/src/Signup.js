import axios from "axios";
export default function Signup(){
  const signup = async () => {
    await axios.post("http://localhost:5000/api/auth/signup",{
      name:"Volunteer",email:"test@mail.com",password:"123456"
    });
  };
  return <button onClick={signup}>Signup</button>;
}