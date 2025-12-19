import { Switch, Route } from "wouter";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import JornadaHistorica from "./pages/JornadaHistorica";
import LaboratorioVirtual from "./pages/LaboratorioVirtual";
import Simulacoes from "./pages/Simulacoes";
import Teoria from "./pages/Teoria";
import Aplicacoes from "./pages/Aplicacoes";
import NotFound from "./pages/NotFound";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/jornada" component={JornadaHistorica} />
      <Route path="/laboratorio" component={LaboratorioVirtual} />
      <Route path="/simulacoes" component={Simulacoes} />
      <Route path="/teoria" component={Teoria} />
      <Route path="/aplicacoes" component={Aplicacoes} />
      {/* Rota de fallback para 404 */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ThemeProvider defaultTheme="dark" switchable>
      <div className="bg-background min-h-screen text-foreground">
        <Router />
      </div>
    </ThemeProvider>
  );
}

export default App;