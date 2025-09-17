import '@ant-design/v5-patch-for-react-19';
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import UserListPage from "./pages/UserListPage";
import HomePage from "./pages/HomePage";
import UserPage from "./pages/DetailUserPage.tsx";
import PostDetailPage from './pages/PostDetailPage.tsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <HomePage />
  },
  {
  path: '/users',
  element: <UserListPage />
  },
  {
    path: "/users/:id",
    element: <UserPage />
  },
  {
    path: "/posts/:id",
    element: <PostDetailPage />
  }
])

const App: React.FC = () => {
  return (
    <RouterProvider router={router} />
  )
}

export default App;