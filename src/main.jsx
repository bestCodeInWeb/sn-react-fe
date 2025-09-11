import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { Provider } from 'react-redux'
import { store } from './redux/store.js'
import { RouterProvider } from 'react-router-dom'
import router from './router/index.js'
import { keycloak, keycloakInitOptions } from './keycloak/index.js'
import { ReactKeycloakProvider } from '@react-keycloak/web'

createRoot(document.getElementById('root')).render(
  <ReactKeycloakProvider authClient={keycloak} initOptions={keycloakInitOptions}>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </ReactKeycloakProvider>,
)
