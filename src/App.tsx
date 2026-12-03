import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import { Route, Routes } from "react-router";
import HomePage from "./pages/HomePage";
import PlayPage from "./pages/PlayPage";

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      {/*       <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-8"> */}
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/play" element={<PlayPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
