

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import AuthorPage from "./pages/AuthorPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/author/:slug" element={<AuthorPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
