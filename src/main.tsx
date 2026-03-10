import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import * as Sentry from "@sentry/react";
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import AllChampsPage from "./pages/AllChamps";
import NewChampPage from "./pages/NewChamp";
import NotFoundPage from "./pages/errors/NotFound";
import { ToastContainer } from "react-toastify";

Sentry.init({
  dsn: "https://130b2d6e88303febb1d18fc928663f1d@o4510912035815424.ingest.de.sentry.io/4510951884783696",
  sendDefaultPii: true,
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AllChampsPage />} />
        <Route path="/newchamp" element={<NewChampPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
    <ToastContainer/>
  </StrictMode>,
);
