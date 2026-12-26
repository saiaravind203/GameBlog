import { BrowserRouter, Route, Routes } from "react-router-dom";
import { useTheme } from "../hooks/useTheme";
import AllPostsPage from "../pages/AllPostsPage";
import HomePage from "../pages/HomePage";
import NotFoundPage from "../pages/NotFoundPage";
import PostPage from "../pages/PostPage";
import ProfilePage from "../pages/ProfilePage";
import SavedPostsPage from "../pages/SavedPostsPage";
import SigninPage from "../pages/SigninPage";
import SignupPage from "../pages/SignupPage";
import WritePostPage from "../pages/WritePostPage";

function AppRoutes() {
  const { dark, toggleTheme } = useTheme();
  const pageProps = { dark, onToggleTheme: toggleTheme };

  return (
    <Routes>
      <Route path="/" element={<HomePage {...pageProps} />} />
      <Route path="/posts" element={<AllPostsPage {...pageProps} />} />
      <Route path="/post/:postId" element={<PostPage {...pageProps} />} />
      <Route path="/profile" element={<ProfilePage {...pageProps} />} />
      <Route path="/saved" element={<SavedPostsPage {...pageProps} />} />
      <Route path="/write" element={<WritePostPage {...pageProps} />} />
      <Route path="/signin" element={<SigninPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
