import './App.css'
import {Routes, Route} from "react-router-dom";
import MainLayout from "@/components/MainLayout.jsx";
import LoginPage from "@/pages/LoginPage.jsx";
import RegisterPage from "@/pages/RegisterPage.jsx";
import AuthLayout from "@/components/AuthLayout.jsx";
function App() {

  const fetchData = [
    {
      id: "v60",
      title: "Hario V60",
      description: "A classic pour-over method that yields a clean, crisp cup, highlighting the nuanced floral and fruity notes of light-roasted coffees.",
      imageUrl: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf"
    },
    {
      id: "aeropress",
      title: "AeroPress",
      description: "A highly versatile brewer that uses pressure to extract a rich, full-bodied coffee in under two minutes.",
      imageUrl: null // Тут спрацює наша красива заглушка!
    }
  ]
  const guidesFromDB = [
    {
      id: 1,
      title: "Water Chemistry Guide",
      description: "Learn how magnesium, calcium, and buffer levels affect your coffee extraction and how to brew with the perfect water recipe.",
      pdfUrl: "/docs/water-chemistry-guide.pdf" // Шлях до файлу у папці public або лінк на бекенд
    },
    {
      id: 2,
      title: "The Light Roast Ritual",
      description: "A comprehensive manual on managing high temperatures and finer grind sizes to eliminate sourness from ultra-light Nordic roasts.",
      pdfUrl: "/docs/light-roast-ritual.pdf"
    }
  ];
  return (
    <>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<div>Home</div>} />
          <Route path="/add-brew-log" element={<div>Add brew log</div>} />
          <Route path="/methods/:id" element={<div>Method</div>} />
          <Route path="/brew-log/:id" element={<div>brew-log</div>} />
          {/*<Route path="*"  element={<NotFound/>} />*/}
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
