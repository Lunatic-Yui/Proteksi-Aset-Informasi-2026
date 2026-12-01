import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import SiteLayout from "./components/SiteLayout.jsx";
import Books from "./pages/Books.jsx";
import Characters from "./pages/Characters.jsx";
import Confess from "./pages/Confess.jsx";
import Home from "./pages/Home.jsx";
import Ideas from "./pages/Ideas.jsx";
import Journey from "./pages/Journey.jsx";
import Notes from "./pages/Notes.jsx";
import NotFound from "./pages/NotFound.jsx";
import Papers from "./pages/Papers.jsx";
import Profile from "./pages/Profile.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<Home />} />
        <Route path="journey" element={<Journey />} />
        <Route path="book" element={<Books />} />
        <Route path="note" element={<Notes />} />
        <Route path="paper" element={<Papers />} />
        <Route path="ideas" element={<Ideas />} />
        <Route path="character" element={<Characters />} />
        <Route path="characters" element={<Navigate to="/character" replace />} />
        <Route path="profile" element={<Profile />} />
        <Route path="confess" element={<Confess />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
