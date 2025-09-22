import { createContext } from "react";

const ContextProvider = createContext(null);

export const ContextWrapper = ({ children }) => {
  const fakeData = {
    lastBackup: "",
    vehicles: [
      {
        vrn: "ab12bc",
        model: "jackal",
        holdingOrg: "1 r yorks",
        esp: "2520-d-100",
        faults: [],
        services: [
          { type: "monthly", date: "20/10/2025" },
          { type: "6 monthly", date: "20/10/2025" },
          { type: "12 monthly", date: "20/10/2025" },
        ],
        inspections: [
          { type: "mei", date: "20/10/2025" },
          { type: "6msi", date: "20/10/2025" },
          { type: "933", date: "20/10/2025" },
          { type: "934", date: "20/10/2025" },
        ],
      },
      {
        vrn: "ab12bc",
        model: "jackal",
        holdingOrg: "1 r yorks",
        esp: "2520-d-100",
        faults: [],
        services: [
          { type: "monthly", date: "20/10/2025" },
          { type: "6 monthly", date: "20/10/2025" },
          { type: "12 monthly", date: "20/10/2025" },
        ],
        inspections: [
          { type: "mei", date: "20/10/2025" },
          { type: "6msi", date: "20/10/2025" },
          { type: "933", date: "20/10/2025" },
          { type: "934", date: "20/10/2025" },
        ],
      },
    ],
  };

  return (
    <ContextProvider.Provider value={{ fakeData }}>
      {children}
    </ContextProvider.Provider>
  );
};

export default ContextProvider;
