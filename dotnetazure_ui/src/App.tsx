import './App.css'
import Page from './components/page'
import { useMsal } from "@azure/msal-react";
import LogoutButton from "./auth/LogoutButton";

function App() {
    const { accounts } = useMsal();

    const currentUser = accounts[0];

    const userInfo = {
        name: currentUser?.name,
        email: currentUser?.username,
        userId: currentUser?.localAccountId
    };
  return (
    <>
      <section id="center">
        <div>
                    <span>
                        Welcome, {currentUser?.name}
                    </span>

                    <LogoutButton />
                </div>
         <Page/>
      </section>
    </>
  )
}

export default App
