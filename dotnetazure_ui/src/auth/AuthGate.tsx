
import { useEffect, useRef, useState, type PropsWithChildren } from "react";
import { useMsal } from "@azure/msal-react";
import { InteractionStatus } from "@azure/msal-browser";
import { loginRequest } from "./msalConfig";

function AuthGate({ children }: PropsWithChildren) {
  const { instance, accounts, inProgress } = useMsal();
  const loginStarted = useRef(false);
  const [loginError, setLoginError] = useState("");

  useEffect(() => {
    if (
      inProgress === InteractionStatus.None &&
      accounts.length === 0 &&
      !loginStarted.current
    ) {
      loginStarted.current = true;

      instance.loginRedirect(loginRequest).catch((error) => {
        loginStarted.current = false;
        setLoginError(error.message || "Login failed");
      });
    }
  }, [instance, accounts, inProgress]);

  useEffect(() => {
    if (accounts.length > 0 && !instance.getActiveAccount()) {
      instance.setActiveAccount(accounts[0]);
    }
  }, [accounts, instance]);

  if (loginError) {
    return <div>Authentication error: {loginError}</div>;
  }

  if (accounts.length === 0) {
    return <div>Redirecting to Microsoft login...</div>;
  }

  return <>{children}</>;
}

export default AuthGate;
