import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  size?: number;
  strokeWidth?: number;
  /** Stronger tint behind the line work. Used for the active navigation item. */
  filled?: boolean;
};

/**
 * Builds one duotone icon: crisp line work plus a soft tinted shape behind it.
 * All icons share a 24px grid, round caps and joins, and use currentColor.
 */
export function createIcon(displayName: string, outline: React.ReactNode, tint?: React.ReactNode) {
  function Icon({ size = 24, strokeWidth = 1.75, filled = false, className, ...rest }: IconProps) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
        className={className}
        {...rest}
      >
        {tint && (
          <g fill="currentColor" fillOpacity={filled ? 0.3 : 0.14} stroke="none">
            {tint}
          </g>
        )}
        {outline}
      </svg>
    );
  }
  Icon.displayName = displayName;
  return Icon;
}
