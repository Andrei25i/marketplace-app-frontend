import { createBrowserRouter, Navigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import ProtectedRoute from "./ProtectedRoute";
import Register from "../pages/auth/Register";
import Login from "../pages/auth/Login";
import ForgotPassword from "../pages/auth/ForgotPassword";
import ResetPassword from "../pages/auth/ResetPassword";
import NotFound from "../pages/notFound/NotFound";
import Categories from "@/pages/categories/Categories";
import Home from "@/pages/home/Home";
import Search from "@/pages/search/Search";
import AdDetails from "@/pages/adDetails/AdDetails";
import MyProfile from "@/pages/profile/MyProfile";
import PublicUserProfile from "@/pages/profile/PublicUserProfile";
import AuthLayout from "@/layouts/AuthLayout";
import EditProfile from "@/pages/profile/EditProfile";
import UserAds from "@/pages/profile/UserAds";
import FavoriteAds from "@/pages/profile/FavoriteAds";
import PostAd from "@/pages/post/PostAd";
import EditAd from "@/pages/post/EditAd";
import ChangePassword from "@/pages/profile/ChangePassword";
import ActiveSessions from "@/pages/profile/ActiveSessions";
import Messages from "@/pages/messages/Messages";
import SellerReviews from "@/pages/reviews/SellerReviews";
import MyReviews from "@/pages/profile/MyReviews";
import AdminRoute from "./AdminRoute";
import AdminUsers from "@/pages/admin/AdminUsers";
import AdminActions from "@/pages/admin/AdminActions";
import AdminLayout from "@/layouts/AdminLayout";
import AdminStats from "@/pages/admin/AdminStats";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "search",
        element: <Search />,
      },
      {
        path: "categories",
        element: <Categories />,
      },
      {
        path: "ads/:id",
        element: <AdDetails />,
      },
      {
        path: "user/:id",
        element: <PublicUserProfile />,
      },
      {
        path: "user/:id/ads",
        element: <UserAds />,
      },
      {
        path: "user/:id/reviews",
        element: <SellerReviews />,
      },

      {
        element: <ProtectedRoute />,
        children: [
          {
            path: "post",
            element: <PostAd />,
          },
          { path: "ads/:id/edit", element: <EditAd /> },
          {
            path: "profile",
            element: <MyProfile />,
          },
          {
            path: "profile/edit",
            element: <EditProfile />,
          },
          { path: "profile/password", element: <ChangePassword /> },
          { path: "profile/sessions", element: <ActiveSessions /> },
          {
            path: "profile/favorites",
            element: <FavoriteAds />,
          },
          {
            path: "profile/reviews",
            element: <MyReviews />,
          },
          { path: "messages/:conversationId?", element: <Messages /> },
          {
            element: <AdminRoute />,
            children: [
              {
                path: "admin",
                element: <AdminLayout />,
                handle: { transitionGroup: true },
                children: [
                  { index: true, element: <Navigate to="stats" replace /> },
                  { path: "stats", element: <AdminStats /> },
                  { path: "users", element: <AdminUsers /> },
                  { path: "actions", element: <AdminActions /> },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    element: <AuthLayout />,
    children: [
      { path: "/login", element: <Login /> },
      { path: "/register", element: <Register /> },
      { path: "/forgot-password", element: <ForgotPassword /> },
      { path: "/reset-password", element: <ResetPassword /> },
    ],
  },
  { path: "*", element: <NotFound /> },
]);

export default router;
