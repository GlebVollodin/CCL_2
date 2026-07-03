import {Routes, Route} from "react-router-dom";
import MainLayout from "@/components/MainLayout.jsx";
import LoginPage from "@/pages/LoginPage.jsx";
import RegisterPage from "@/pages/RegisterPage.jsx";
import AuthLayout from "@/components/AuthLayout.jsx";
import AddBrewLog from "@/pages/AddBrewLog.jsx";
import HomePage from "@/pages/HomePage.jsx";
import BrewLogPage from "@/pages/BrewLogPage.jsx";
import NotFoundPage from "@/pages/NotFoundPage.jsx";
import UserSettings from "@/pages/UserPage.jsx";
import MethodPage from "@/pages/MethodPage.jsx";
import ProtectedRoutes from "@/service/ProtectionRoute.jsx";

function App() {
  return (
    <>
      <Routes>
        <Route element={<ProtectedRoutes> <MainLayout /> </ ProtectedRoutes>}>
          <Route path="/" element={<HomePage />} />
          <Route path="/add-brew-log" element={<AddBrewLog />} />
          <Route path="/methods/:id" element={<MethodPage />} />
          <Route path="/brew-log/:id" element={<BrewLogPage />} />
          <Route path="/user" element={<UserSettings />} />
          <Route path="*"  element={<NotFoundPage/>} />
        </Route>

        <Route element={<AuthLayout />}>
          <Route path={"/login"} element={<LoginPage />} />
          <Route path={"/sign-up"} element={<RegisterPage />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
