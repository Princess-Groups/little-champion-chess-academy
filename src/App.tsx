import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Layout from "@/components/Layout";
import Loader from "@/components/Loader";
import Index from "./pages/Index";
import About from "./pages/About";
import Achievements from "./pages/Achievements";
import Gallery from "./pages/Gallery";
import Courses from "./pages/Courses";
import ChessClassesNagercoil from "./pages/courses/ChessClassesNagercoil";
import ChessClassesForKids from "./pages/courses/ChessClassesForKids";
import OnlineChessCoachingIndia from "./pages/courses/OnlineChessCoachingIndia";
import BeginnerChessTraining from "./pages/courses/BeginnerChessTraining";
import Location from "./pages/Location";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <Loader />
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Index />} />
            <Route path="/about" element={<About />} />
            <Route path="/achievements" element={<Achievements />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/courses/chess-classes-nagercoil" element={<ChessClassesNagercoil />} />
            <Route path="/courses/chess-classes-for-kids" element={<ChessClassesForKids />} />
            <Route path="/courses/online-chess-coaching-india" element={<OnlineChessCoachingIndia />} />
            <Route path="/courses/beginner-chess-training" element={<BeginnerChessTraining />} />
            <Route path="/location" element={<Location />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
