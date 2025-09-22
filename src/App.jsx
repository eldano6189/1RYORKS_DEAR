import { Routes, Route } from "react-router";

import Layout from "./components/layout/layout";
import Vehicles from "./pages/vehicles/vehicles";
import Settings from "./pages/settings/settings";

const App = () => {
  return (
    <div className="App">
      <Layout>
        <Routes>
          <Route path="/vehicles" element={<Vehicles />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </Layout>
    </div>
  );
};

export default App;
