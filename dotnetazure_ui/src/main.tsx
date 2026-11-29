
import React from "react";
import ReactDOM from "react-dom/client";
import { MsalProvider } from "@azure/msal-react";

import App from "./App";
import AuthGate from "./auth/AuthGate";
import { msalInstance } from "./auth/msalConfig";

async function initializeApp() {
  await msalInstance.initialize();

  ReactDOM.createRoot(
    document.getElementById("root")!
  ).render(
    <React.StrictMode>
      <MsalProvider instance={msalInstance}>
        <AuthGate>
          <App />
        </AuthGate>
      </MsalProvider>
    </React.StrictMode>
  );
}

initializeApp();
