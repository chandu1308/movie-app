import Home from "./Pages/Home.jsx";
import { Route, Routes } from "react-router-dom";
import { Favorites } from "./Pages/Favorites.jsx";
import Navbar from "./Components/Navbar.jsx";
// import { MovieProvider } from "./context/movieContext.jsx";
import { MovieProvider } from "./context/movieContext.jsx";

export const App = () => {
  return (
    <>
      <MovieProvider>
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/favorites" element={<Favorites />} />
          </Routes>
        </main>
      </MovieProvider>
    </>
  );
};
