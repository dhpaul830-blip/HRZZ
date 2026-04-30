import { Toaster } from "sonner";
import NotFound from "./pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import InvestmentMemo from "./pages/InvestmentMemo";
import PerspectiveEssay from "./pages/PerspectiveEssay";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/investments/:slug" component={InvestmentMemo} />
      <Route path="/perspective/:slug" component={PerspectiveEssay} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <>
          <Toaster />
          <Router />
        </>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;