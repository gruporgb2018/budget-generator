import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { BudgetProvider } from "./contexts/BudgetContext";
import { GoogleDriveProvider } from "./contexts/GoogleDriveContext";
import { useAutoSync } from "./hooks/useAutoSync";
import Home from "./pages/Home";

import NewBudgetPage from "./pages/NewBudgetPage";
import ConsultBudgetsPage from "./pages/ConsultBudgetsPage";
import ManageBudgetsPage from "./pages/ManageBudgetsPage";
import EditBudgetPage from "./pages/EditBudgetPage";
import SettingsPage from "./pages/SettingsPage";
import BudgetPreviewPage from "./pages/BudgetPreviewPage";
import DashboardPage from "./pages/DashboardPage";
import TemplatesPage from "./pages/TemplatesPage";
import SalesPage from "./pages/SalesPage";
import CalendarPage from "./pages/CalendarPage";
import DocumentManagementPage from "./pages/DocumentManagementPage";

function AppContent() {
  // Ativa sincronização automática em tempo real
  useAutoSync({
    enabled: true,
    intervalMs: 5 * 60 * 1000, // 5 minutos
  });

  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/new-budget"} component={NewBudgetPage} />
      <Route path={"/consult-budgets"} component={ConsultBudgetsPage} />
      <Route path={"/manage-budgets"} component={ManageBudgetsPage} />
      <Route path={"/edit-budget/:budgetId"} component={EditBudgetPage} />
      <Route path={"/settings"} component={SettingsPage} />
      <Route path={"/budget-preview/:budgetId"} component={BudgetPreviewPage} />
      <Route path={"/dashboard"} component={DashboardPage} />
      <Route path={"/templates"} component={TemplatesPage} />
      <Route path={"/sales"} component={SalesPage} />
      <Route path={"/calendar"} component={CalendarPage} />
      <Route path={"/documents"} component={DocumentManagementPage} />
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
        <BudgetProvider>
          <GoogleDriveProvider>
            <TooltipProvider>
              <Toaster />
              <AppContent />
            </TooltipProvider>
          </GoogleDriveProvider>
        </BudgetProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
