
import { useMsal } from "@azure/msal-react";

function LogoutButton() {
    const { instance } = useMsal();

    const handleLogout = async () => {
        try {
            await instance.logoutRedirect({
                account: instance.getActiveAccount(),
                postLogoutRedirectUri: "http://localhost:5173"
            });
        } catch (error) {
            console.error("Logout failed:", error);
        }
    };

    return (
        <button onClick={handleLogout}>
            Logout
        </button>
    );
}

export default LogoutButton;
