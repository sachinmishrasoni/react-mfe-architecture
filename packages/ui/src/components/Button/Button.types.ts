
import type { ButtonProps as MuiButtonProps } from "@mui/material/Button";

export type ButtonVariant =
  | "contained"
  | "outlined"
  | "text";

export type ButtonSize = "small" | "medium" | "large";

export interface ButtonProps extends MuiButtonProps {
  loading?: boolean;
  fullWidth?: boolean;
}
