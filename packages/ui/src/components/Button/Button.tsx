
import MuiButton from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";

import type { ButtonProps } from "./Button.types";

const Button = ({
    variant = "contained",
    size = "medium",
    color = "primary",
    loading = false,
    disabled = false,
    fullWidth = false,
    children,
    startIcon,
    endIcon,
    ...props
}: ButtonProps) => {
    return (
        <MuiButton
            variant={variant}
            size={size}
            color={color}
            disabled={disabled || loading}
            fullWidth={fullWidth}
            startIcon={
                loading ? undefined : startIcon
            }
            endIcon={
                loading ? undefined : endIcon
            }
            {...props}
        >
            {loading && (
                <CircularProgress
                    size={18}
                    color="inherit"
                    sx={{ mr: 1 }}
                />
            )}

            {children}
        </MuiButton>
    );
};

export default Button;
