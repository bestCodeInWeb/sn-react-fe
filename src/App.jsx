import { useKeycloak } from "@react-keycloak/web";
import { useEffect } from "react";
import { Outlet } from "react-router-dom"
import { axiosPrivate } from "./api";
import AppLoadingPage from "./components/app/AppLoadingPage";

const App = () => {
  const { keycloak, initialized } = useKeycloak();

  useEffect(() => {
    if (initialized && !keycloak.authenticated) {
      keycloak.login();
    }
    axiosPrivate.defaults.headers['Authorization'] = `Bearer ${keycloak.token}`;
    console.log("UserId:", keycloak.tokenParsed?.sub);
  }, [initialized, keycloak, keycloak.token]);

  if (!initialized) {
    return <AppLoadingPage />;
  }

  return <Outlet />;
}

export default App
