import { createContext, useContext } from "react";

// Pages with unsaved state (e.g. the code editor on Interview Prep) register a
// guard here so in-app navigation can warn the user before leaving.
const ProgressRouteContext = createContext({ confirmIfEditing: null });

export const useProgressRoute = () => useContext(ProgressRouteContext);

export default ProgressRouteContext;
