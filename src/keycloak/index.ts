import Keycloak, { KeycloakInitOptions } from "keycloak-js";

const keycloakConfig = {
  url: 'http://localhost:8080/',
  realm: 'sn',
  clientId: 'sn-react',
};

export const keycloakInitOptions: KeycloakInitOptions = {
  onLoad: "login-required",
  checkLoginIframe: true,
  pkceMethod: "S256",
  flow: "standard",
};

export const keycloak = new Keycloak(keycloakConfig);
