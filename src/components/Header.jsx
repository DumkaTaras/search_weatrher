import { useEffect, useState } from "react";
import logotype from "../assets/logotype.png";
import { Login_Modal } from "./logging/Sign_up";
import { getData } from "./logging/Sign_up";
import "./Header.css";

export default function Header() {
  const [sign, setSign] = useState(false);
  const [profile, setProfile] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 480);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 480);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const closeMobileMenu = () => {
    setMobileOpen(false);
  };

  return (
    <div className="Header">
      <div className="logotype">
        <img src={logotype} alt="logo" />
      </div>

      {!isMobile && (
        <>
          <ul>
            <li>
              <a href="#about">Who we are</a>
            </li>
            <li>
              <a href="#contacts">Contacts</a>
            </li>
            <li>
              <a href="#menu">Menu</a>
            </li>
          </ul>

          <div className="sign-up">
            {getData == null && (
              <button
                onClick={() => {
                  setSign(true);
                }}
              >
                Sign Up
              </button>
            )}
            {getData != null && (
              <div
                className="Profile"
                onClick={() => {
                  setProfile(true);
                }}
              >
                <img
                  id="profile"
                  src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
                  alt="profile"
                />
                <p>{getData.map((user) => user.name)}</p>
              </div>
            )}
          </div>
        </>
      )}

      {isMobile && (
        <>
          <button
            className="mobile-menu-button"
            onClick={() => setMobileOpen((prev) => !prev)}
            type="button"
          >
            <span className="burger" />
            <span>{mobileOpen ? "Close" : "Menu"}</span>
          </button>

          <div className={`mobile-menu-panel ${mobileOpen ? "open" : ""}`}>
            <ul>
              <li>
                <a href="#about" onClick={closeMobileMenu}>
                  Who we are
                </a>
              </li>
              <li>
                <a href="#contacts" onClick={closeMobileMenu}>
                  Contacts
                </a>
              </li>
              <li>
                <a href="#menu" onClick={closeMobileMenu}>
                  Menu
                </a>
              </li>
            </ul>

            <div className="mobile-sign-profile">
              {getData == null && (
                <button
                  onClick={() => {
                    setSign(true);
                    setMobileOpen(false);
                  }}
                >
                  Sign Up
                </button>
              )}
              {getData != null && (
                <div
                  className="Profile"
                  onClick={() => {
                    setProfile(true);
                    setMobileOpen(false);
                  }}
                >
                  <img
                    id="profile"
                    src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
                    alt="profile"
                  />
                  <p>{getData.map((user) => user.name)}</p>
                </div>
              )}
            </div>
          </div>
        </>
      )}

      <Login_Modal show={sign} />
      {getData != null && profile && (
        <div className="Profile-board">
          <div className="Profile-photo">
            <span
              onClick={() => {
                setProfile(false);
              }}
              style={{
                fontSize: "20px",
                right: "10px",
                top: "10px",
                position: "absolute",
                cursor: "pointer",
              }}
            >
              &#215;
            </span>
            <img
              src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
              alt="profile"
            />
          </div>
          {getData.map((user) => {
            return (
              <div className="Profile-info" key={user.email}>
                <h3>{user.name}</h3>
                <h4>{user.email}</h4>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
