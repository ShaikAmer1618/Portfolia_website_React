import Navbar from "./components/navbar";
import { Routes, Route } from "react-router-dom";

import Home from "./routes/Home";
import Blog from "./routes/Blog";
import Work from "./routes/Work";

function App() {
  return (
    <div className="full-height-flex">
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/work" element={<Work />} />
      </Routes>
    </div>
  );
}

export default App;