import { Route, Routes } from "react-router-dom";
import RootLayout from "./layouts/RootLayout";
import EditorialLayout from "./layouts/EditorialLayout";
import Landing from "./pages/Landing";
import Work from "./pages/Work";
import EventStory from "./pages/EventStory";
import Gallery from "./pages/Gallery";
import { AboutAndContact, ExperienceAndSkills } from "./pages/GroupedSections";
import ExperienceDetail from "./pages/ExperienceDetail";
import NotFound from "./pages/NotFound";
import ProjectDetail from "./pages/ProjectDetail";

export default function App() {
  return (
    <Routes>
      <Route index element={<Landing />} />
      <Route element={<EditorialLayout />}>
        <Route path="work" element={<Work />} />
        <Route path="experience" element={<ExperienceAndSkills />} />
        <Route path="about" element={<AboutAndContact />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="events/:slug" element={<EventStory />} />
        <Route path="projects/:slug" element={<ProjectDetail />} />
      </Route>
      <Route element={<RootLayout />}>
        <Route path="experience/:slug" element={<ExperienceDetail />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
