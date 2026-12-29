import { Route, Routes } from "react-router-dom";
import RootLayout from "./layouts/RootLayout";
import EditorialLayout from "./layouts/EditorialLayout";
import Landing from "./pages/Landing";
import Work from "./pages/Work";
import ExperienceDetail from "./pages/ExperienceDetail";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import ProjectDetail from "./pages/ProjectDetail";

export default function App() {
  return (
    <Routes>
      <Route index element={<Landing />} />
      <Route element={<EditorialLayout />}>
        <Route path="work" element={<Work />} />
      </Route>
      <Route element={<RootLayout />}>
        <Route path="classic" element={<Home />} />
        <Route path="projects/:slug" element={<ProjectDetail />} />
        <Route path="experience/:slug" element={<ExperienceDetail />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
