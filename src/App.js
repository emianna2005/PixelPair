import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import SubmitSituation from "./pages/SubmitSituation";
import GroupDiscussion from "./pages/GroupDiscussion";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/submit" element={<SubmitSituation />} />
        <Route path="/discussion" element={<GroupDiscussion />} />
      </Routes>
    </Router>
  );
}

export default App;