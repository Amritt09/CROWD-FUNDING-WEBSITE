import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { BrowserRouter } from "react-router-dom";
import ProjectProvider from "./context/ProjectContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <ProjectProvider>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </ProjectProvider>
);

