import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import LearnPQC from "./pages/LearnPQC";
import QuantumSimulator from "./pages/QuantumSimulator";
import PasswordManager from "./pages/PasswordManager";
import PasswordHealth from "./pages/PasswordHealth";
import PasswordGenerator from "./pages/PasswordGenerator";
import AppLayout from "./components/AppLayout";


function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/vault"} component={PasswordManager} />
      <Route path={"/generator"} component={PasswordGenerator} />
      <Route path={"/health"} component={PasswordHealth} />
      <Route path={"/learn"} component={LearnPQC} />
      <Route path={"/simulator"} component={QuantumSimulator} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <AppLayout>
            <Router />
          </AppLayout>
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
