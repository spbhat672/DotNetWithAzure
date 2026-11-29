
import { useMsal, useIsAuthenticated } from "@azure/msal-react";
import { loginRequest } from "./msalConfig";

function AuthButtons() {
  const { instance, accounts } = useMsal();
  const isAuthenticated = useIsAuthenticated();

  const handleLogin = async () => {
    await instance.loginPopup(loginRequest);
  };

  const handleLogout = async () => {
    await instance.logoutPopup({
      account: accounts[0]
    });
  };

  return (
    <div>
      {isAuthenticated ? (
        <>
          <p>Welcome, {accounts[0]?.name}</p>
          <button onClick={handleLogout}>
            Logout
          </button>
        </>
      ) : (
        <button onClick={handleLogin}>
          Login with Microsoft
        </button>
      )}
    </div>
  );
}

export default AuthButtons;
