import { useDebounce } from "@repo/hooks";
import { Button, ThemeProvider } from "@repo/ui"

function App() {
  const debouncedSearch = useDebounce('', 500);
  console.log("debouncedSearch", debouncedSearch);
  
  return (
    <ThemeProvider>
      <Button>Click me</Button>
    </ThemeProvider>
  )
}

export default App
