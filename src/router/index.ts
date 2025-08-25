import { RouteObject, createBrowserRouter, Navigate, redirect } from "react-router-dom";
import App from "../App";
import FeedPage from "../pages/FeedPage";
import NotFoundPage from "../pages/NotFoundPage";
import DialogsPage from "../pages/DialogsPage";
import DialogPage from "../pages/DialogPage";
import SearchPage from "../pages/SearchPage";
import PeoplePage from "../pages/PeoplePage";
import SettingsPage from "../pages/SettingsPage";
import ForgotPasswordPage from "../pages/ForgotPasswordPage";
import GamesPage from "../pages/GamesPage";
import ProfilePage from "../pages/ProfilePage";
import CreatePostPage from "../pages/CreatePostPage";

export const routes: RouteObject[] = [
  {
    path: "/",
    Component: App,
    children: [
      {
        index: true,
        loader: () => redirect("/feed")
      },
      { path: '/feed', Component: FeedPage },
      { 
        path: '/dialogs', 
        Component: DialogsPage, 
        children: [
          { path: ':id', Component: DialogPage }
        ] 
      },
      { path: '/search', Component: SearchPage },
      { path: '/people', Component: PeoplePage },
      { path: '/settings', Component: SettingsPage },
      { path: '/forgot-password', Component: ForgotPasswordPage },
      { path: '/games', Component: GamesPage },
      { path: '/profile/:id', Component: ProfilePage },
      { path: '/profile/:id/post/create', Component: CreatePostPage },
      { path: "*", Component: NotFoundPage },
    ],
  },
];

const router = createBrowserRouter(routes);

export default router;
