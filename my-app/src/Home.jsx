import "./App.css";
import usePWAInstall from "./usePWAInstall";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

export default function Home() {
  const { installApp, isInstalled, isInstallable} = usePWAInstall();
  const navigate = useNavigate();

  // ✅ Auto redirect when app opens
  useEffect(() => {
    if (window.matchMedia("(display-mode: standalone)").matches) {
      navigate("/app");
    }
  }, []);

  return (
    <div className="container">

      {/* Header */}
      <div className="header">
        <span className="back">←</span>
        <span className="title">chatgpt</span>
        <div className="profile">V</div>
      </div>

      {/* App Info */}
      <div className="app-info">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg"
          alt="app"
          className="app-logo"
        />

        <div>
          <h2>ChatGPT</h2>
          <p className="company">OpenAI</p>
          <p className="meta">Contains ads · In-app purchases</p>
        </div>
      </div>

      {/* Stats */}
      <div className="stats">
        <div>
          <strong>4.5★</strong>
          <p>4.27Cr reviews</p>
        </div>
        <div>
          <strong>100Cr+</strong>
          <p>Downloads</p>
        </div>
        <div>
          <strong>12+</strong>
          <p>Rated for 12+</p>
        </div>
      </div>

      {/* BUTTON */}
<div className="buttons">

  {!isInstalled && (
    <button
      className="install"
      onClick={installApp}
      disabled={!isInstallable}
    >
      Install
    </button>
  )}

  {isInstalled && (
    <button className="install" onClick={() => navigate("/app")}>
      Open
    </button>
  )}

</div>

      {/* Screenshots */}
      <div className="screenshots">
        <img src="https://via.placeholder.com/120x240" />
        <img src="https://via.placeholder.com/120x240" />
        <img src="https://via.placeholder.com/120x240" />
      </div>

    </div>
  );
}