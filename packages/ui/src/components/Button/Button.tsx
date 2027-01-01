
import type { ButtonProps } from "./Button.types";

const Button = ({
    variant = "primary",
    size = "md",
    loading = false,
    fullWidth = false,
    disabled,
    children,
    className = "",
    ...props
}: ButtonProps) => {
    const classes = [
        "repo-btn",
        `repo-btn--${variant}`,
        `repo-btn--${size}`,
        fullWidth ? "repo-btn--full-width" : "",
        className,
    ]
        .filter(Boolean)
        .join(" ");

    return (
        <button
            {...props}
            className={classes}
            disabled={disabled || loading}
            aria-busy={loading}
        >
            {loading ? "Loading..." : children}
        </button>
    );
};

export default Button;
