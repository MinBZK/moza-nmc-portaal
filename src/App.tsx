import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Overzicht from "./pages/Overzicht";
import MijnOverzicht from "./pages/MijnOverzicht";
import ApiTokens from "./pages/ApiTokens";
import OverDePortaal from "./pages/OverDePortaal";
import Applicaties from "./pages/Applicaties";

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Overzicht />} />
        <Route path="/mijn-overzicht" element={<MijnOverzicht />} />
        <Route path="/api-tokens" element={<ApiTokens />} />
        <Route path="/over" element={<OverDePortaal />} />
        <Route path="/applicaties" element={<Applicaties />} />
      </Routes>
    </Layout>
  );
}
