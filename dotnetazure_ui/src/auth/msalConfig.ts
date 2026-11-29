
import {
  PublicClientApplication,
  type Configuration
} from "@azure/msal-browser";

const tenantId = "5bb0b01f-f686-4f61-bc71-99ce28e8b6ce";

export const msalConfig: Configuration = {
  auth: {
    clientId: "5b471b38-cab7-488b-9a0e-95d31436cc98",
    authority: `https://login.microsoftonline.com/${tenantId}`,
    redirectUri: "http://localhost:5173",
    postLogoutRedirectUri: "http://localhost:5173"
  },
  cache: {
    cacheLocation: "sessionStorage"
  }
};

export const apiScopes = {
  scopes: [
    "api://65211384-24a9-46d3-b84d-981738e0f245/access_as_user"
  ]
};

export const msalInstance =
  new PublicClientApplication(msalConfig);

  export const loginRequest = {
  scopes: ["openid", "profile", "email"]
};
