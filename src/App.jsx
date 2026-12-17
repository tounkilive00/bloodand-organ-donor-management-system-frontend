import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import HomePage from "./pages/HomePage.jsx";
import DonationTypePage from "./pages/DonationTypePage.jsx";
import CollectionSitePage from "./pages/CollectionSitePage.jsx";
import DonorPage from "./pages/DonorPage.jsx";
import DonorHistoryPage from "./pages/DonorHistoryPage.jsx";
import CoordinatorPage from "./pages/CoordinatorPage.jsx";
import CoordinatorDetailPage from "./pages/CoordinatorDetailPage.jsx";
import DonationPage from "./pages/DonationPage.jsx";
import DonationFormPage from "./pages/DonationFormPage.jsx";
import DonationDetailPage from "./pages/DonationDetailPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="donation-types" element={<DonationTypePage />} />
        <Route path="collection-sites" element={<CollectionSitePage />} />
        <Route path="donors" element={<DonorPage />} />
        <Route path="donors/:donorCode/blood-units" element={<DonorHistoryPage />} />
        <Route path="coordinators" element={<CoordinatorPage />} />
        <Route path="coordinators/:id" element={<CoordinatorDetailPage />} />
        <Route path="donations" element={<DonationPage />} />
        <Route path="donations/new" element={<DonationFormPage />} />
        <Route path="donations/:id" element={<DonationDetailPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
