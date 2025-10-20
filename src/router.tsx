import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import Layout from "./components/Layout";
import Engagements from "./pages/Engagements";
import Engagements2 from "./pages/Engagements2";
import RSE from "./pages/Engagements/RSE";
import SecuriteSante from "./pages/Engagements/SecuriteSante";
import Environnement from "./pages/Engagements/Environnement";
import Ethique from "./pages/Engagements/Ethique";
import LeGroupe from "./pages/Entreprise";
import ChiffresImplantations from "./pages/Entreprise/ChiffresImplantations";
import Gouvernance from "./pages/Entreprise/Gouvernance";
import Documentation from "./pages/Entreprise/Documentation";
import Activites from "./pages/Activites";
import Logements from "./pages/Activites/Logements";
import Tertiaire from "./pages/Activites/Tertiaire";
import Realisations from "./pages/Realisations";
import RejoignezNous from "./pages/Rejoigneznous";
import NotreEquipe from "./pages/Entreprise/NotreEquipe";
import MentionsLegales from "./pages/Footer/MentionsLegales";
import CGU from "./pages/Footer/CGU";
import Confidentialite from "./pages/Footer/Confidentialite";
import Cookies from "./pages/Footer/Cookies";

export default function AppRouter() {
  return (
    <Router basename="/STRM">
      <ScrollToTop/>
      <Routes>
        {/* Layout global avec Header/Footer */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} /> {/* Page d'accueil */}
          <Route path="contact" element={<Contact />} /> {/* Page Contact */}
          <Route path="/engagements" element={<Engagements />} />
          <Route path="/engagements2" element={<Engagements2 />} />
          <Route path="/engagements/rse" element={<RSE />} />
          <Route
            path="/engagements/securite-sante"
            element={<SecuriteSante />}
          />
          <Route
            path="/engagements/environnement"
            element={<Environnement />}
          />
          <Route path="/engagements/ethique" element={<Ethique />} />
          <Route path="/entreprise" element={<LeGroupe />} />
          <Route
            path="/entreprise/chiffres-implantations"
            element={<ChiffresImplantations />}
          />
          <Route path="/entreprise/gouvernance" element={<Gouvernance />} />
          <Route
            path="/entreprise/documentation"
            element={<Documentation />}
          />
          <Route path="/entreprise/notre-equipe" element={<NotreEquipe />} />
          <Route path="/activites" element={<Activites />} />
          <Route path="/activites/logements" element={<Logements />} />
          <Route path="/activites/tertiaire" element={<Tertiaire />} />
          <Route path="/realisations" element={<Realisations />} />
          <Route path="/rejoignez-nous" element={<RejoignezNous />} />
          <Route path="/mentions-legales" element={<MentionsLegales />} />
          <Route path="/cgu" element={<CGU />} />
          <Route path="/confidentialite" element={<Confidentialite />} />
          <Route path="/cookies" element={<Cookies />} />
          <Route path="*" element={<NotFound />} /> {/* Gestion des 404 */}
        </Route>
      </Routes>
    </Router>
  );
}
