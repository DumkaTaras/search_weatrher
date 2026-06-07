import React, { useState } from "react";


export let getData = JSON.parse(localStorage.getItem("data"))

export const Login_Modal = ({ show }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  let [data,setData] = useState([])

  const saveStorage = () => {
    localStorage.setItem("userName", name.toString())
    localStorage.setItem("userEmail", email.toString())
    localStorage.setItem("userPassword", password.toString())

    let userName = localStorage.getItem("userName");
    let userEmail = localStorage.getItem("userEmail");
    let userPassword = localStorage.getItem("userPassword");
    setData([
        {
            name: userName,
            email: userEmail,
            password: userPassword
        }
    ])

    localStorage.setItem("data", JSON.stringify([{name: userName, email: userEmail, password: userPassword}]))
    
    // location.reload();
    console.log(data)
  };


  if (show&&(getData==""||getData==null)&&data.length==0) {
    return (
      <>
        <div className="Login_modal">
          <div className="modal-content">
            <h2
              style={{
                textAlign: "center",
                marginBottom: "50px",
              }}
            >
              Sign up
            </h2>

            <form id="form">
              <div className="addUserName">
                Username
                <input
                  type="text"
                  value={name}
                  onChange={(event) => {
                    setName(event.target.value);
                  }}
                  placeholder="UserName"
                />
              </div>
              <div className="addUser_email">
                E-Mail
                <input
                  type="text"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                  }}
                  placeholder="E-Mail"
                />
              </div>
              <div className="addUser_password">
                Password
                <input
                  type="password"
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value);
                  }}
                  placeholder="Password"
                />
              </div>
            </form>
            <div className="Save-data">
              <button onClick={() => {
                if(name!==""&&email!==""&&password!==""){
                saveStorage();
                setName('');
                setEmail('');
                setPassword('');
                location.reload();
                }
                else{
                    alert("all inputs must be fills")
                }
              }}> <a href="/">Sign up</a> </button>
            </div>
          </div>
        </div>
      </>
    );
  }
};