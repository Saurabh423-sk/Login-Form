import Createaccount from './components/Createaccount'
import Login from './components/Login'
import { createBrowserRouter, RouterProvider } from "react-router-dom";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Login />
    
  },
  {
    path: "/register",
    element: <Createaccount />
  }
]);

function App() {
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
