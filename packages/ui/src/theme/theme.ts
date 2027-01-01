import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
    palette: {
        primary: {
            main: "#b325eb",
        },
        secondary: {
            main: "#64748b",
        },
        error: {
            main: "#dc2626",
        },
    },
    shape: {
        borderRadius: 8,
    },
    typography: {
        fontFamily: "Inter, Arial, sans-serif",
    },
});