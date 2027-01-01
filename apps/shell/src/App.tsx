// import { useDebounce } from "@repo/hooks";
// import { Button, ThemeProvider } from "@repo/ui"

// function App() {
//   const debouncedSearch = useDebounce('', 500);
//   console.log("debouncedSearch", debouncedSearch);

//   return (
//     <ThemeProvider>
//       <Button>Click me</Button>
//     </ThemeProvider>
//   )
// }

// export default App


import { BrowserRouter, Routes, Route } from "react-router-dom";
import { RemoteRoutes } from "./routes/RemoteRoutes";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<div>Shell Dashboard</div>} />

        {RemoteRoutes()}

      </Routes>
    </BrowserRouter>
  );
}

export default App;
