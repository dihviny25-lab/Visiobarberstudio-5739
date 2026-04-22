import { Route, Switch } from "wouter";
import { Provider } from "./components/provider";
import { AgentFeedback, RunableBadge } from "@runablehq/website-runtime";
import { NavBar } from "./components/NavBar";
import { Dashboard } from "./pages/Dashboard";
import { Scanner } from "./pages/Scanner";
import { Clientes } from "./pages/Clientes";
import { NovoCliente } from "./pages/NovoCliente";
import { Veredito } from "./pages/Veredito";
import { Estilos } from "./pages/Estilos";
import { EstiloDetalhe } from "./pages/EstiloDetalhe";
import { Onboarding } from "./pages/Onboarding";
import { useBarberProfile } from "./hooks/useBarberProfile";
import { useState } from "react";

function AppContent() {
  const { profile, saveProfile } = useBarberProfile();
  const [profileSet, setProfileSet] = useState(!!profile);

  if (!profileSet) {
    return (
      <Onboarding
        onComplete={() => setProfileSet(true)}
      />
    );
  }

  return (
    <div className="relative max-w-md mx-auto min-h-screen" style={{ background: '#1A1A1B' }}>
      <Switch>
        <Route path="/" component={Dashboard} />
        <Route path="/scanner" component={Scanner} />
        <Route path="/clientes" component={Clientes} />
        <Route path="/clientes/novo" component={NovoCliente} />
        <Route path="/clientes/:id" component={NovoCliente} />
        <Route path="/estilos" component={Estilos} />
        <Route path="/estilos/:id" component={EstiloDetalhe} />
        <Route path="/veredito/:id" component={Veredito} />
        <Route path="/veredito">
          {() => {
            window.location.href = '/clientes';
            return null;
          }}
        </Route>
      </Switch>
      <NavBar />
    </div>
  );
}

function App() {
  return (
    <Provider>
      <AppContent />
      {import.meta.env.DEV && <AgentFeedback />}
      {<RunableBadge />}
    </Provider>
  );
}

export default App;
