import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./styles/base.css";
import "./styles/layout.css";
import "./styles/shared.css";
import "./styles/pages/intro.css";
import "./styles/pages/features.css";
import "./styles/pages/process.css";
import "./styles/pages/menu.css";
import "./styles/pages/reviews.css";
import "./styles/pages/activities.css";
import "./styles/pages/careers.css";
import "./styles/pages/contact.css";
import "./styles/animations.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
