import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CookieBanner } from "@/components/cookie-banner";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Materials from "@/pages/materials";
import Privacy from "@/pages/privacy";
import Terms from "@/pages/terms";
import About from "@/pages/about";
import Services from "@/pages/services";
import Calculator from "@/pages/calculator";
import Blog from "@/pages/blog";
import Newsletter from "@/pages/newsletter";
import Diagnostico from "@/pages/diagnostico";
import QuizPerfil from "@/pages/quiz-perfil";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/sobre" component={About} />
      <Route path="/servicos" component={Services} />
      <Route path="/calculadora" component={Calculator} />
      <Route path="/blog" component={Blog} />
      <Route path="/materiais" component={Materials} />
      <Route path="/privacidade" component={Privacy} />
      <Route path="/termos" component={Terms} />
      <Route path="/newsletter" component={Newsletter} />
      <Route path="/diagnostico" component={Diagnostico} />
      <Route path="/quiz-perfil" component={QuizPerfil} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
        <CookieBanner />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
