import { Routes, Route, Navigate } from "react-router-dom";
import PublicLayout from "../layouts/PublicLayout";
import Home from "../pages/public/Home";
import NotFound from "../pages/public/NotFound";
import { PATHS } from "./paths";

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<Home />} />
        <Route path="admission-info" element={<Navigate to={PATHS.admissionInfo} replace />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}