// TypeScript JSX declarations for @nldd/design-system web components used in this project.
import type { HTMLAttributes } from "react";

// Include React.Key so `key` is accepted on custom elements
type CE<T = Record<string, unknown>> = HTMLAttributes<HTMLElement> & T & { children?: React.ReactNode; slot?: string; key?: React.Key };

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "nldd-breadcrumbs": CE<{
        "accessible-label"?: string;
        "no-collapse"?: boolean;
      }>;
      "nldd-breadcrumbs-item": CE<{
        text?: string;
        href?: string;
        current?: boolean;
      }>;
      "nldd-page": CE<{
        "sticky-header"?: "" | boolean;
        "sticky-footer"?: "" | boolean;
        background?: "inherit" | "base" | "tinted";
      }>;
      "nldd-container": CE<{
        layout?: "stack" | "row" | "wrap" | "grid" | "columns";
        "column-count"?: string;
        "md-column-count"?: string;
        gap?: string;
        padding?: string;
        "padding-inline"?: string;
      }>;
      "nldd-icon": CE<{
        name?: string;
        "aria-hidden"?: "true" | "false";
      }>;
      "nldd-top-navigation-bar": CE<{
        "logo-title"?: string;
        "logo-subtitle"?: string;
        "logo-href"?: string;
        "website-title"?: string;
        "website-href"?: string;
        "no-logo"?: boolean;
      }>;
      "nldd-menu-bar": CE<{
        "accessible-label"?: string;
      }>;
      "nldd-menu-bar-item": CE<{
        text?: string;
        icon?: string;
        href?: string;
        current?: boolean | "";
        expandable?: boolean | "";
        "icon-only"?: boolean | "";
        disabled?: boolean | "";
        "accessible-label"?: string;
      }>;
      "nldd-menu": CE<{
        "accessible-label"?: string;
      }>;
      "nldd-menu-item": CE<{
        text?: string;
        icon?: string;
        type?: "button" | "radio" | "checkbox";
        selected?: boolean;
        disabled?: boolean | "";
      }>;
      "nldd-skip-link": CE<{
        href?: string;
        text?: string;
      }>;
      "nldd-page-footer": CE;
      "nldd-page-footer-legal-bar": CE<{
        "accessible-label"?: string;
      }>;
      "nldd-page-footer-legal-bar-item": CE<{
        text?: string;
        href?: string;
      }>;
      "nldd-card": CE<{
        "accessible-label"?: string;
        title?: string;
        "supporting-text"?: string;
      }>;
      "nldd-collection": CE<{
        layout?: "grid" | "list";
        "column-count"?: string;
        "item-width"?: string;
        gap?: string;
      }>;
      "nldd-tag": CE<{
        color?: "neutral" | "accent" | "success" | "warning" | "error";
        size?: "sm" | "md" | "lg";
      }>;
      "nldd-button": CE<{
        variant?: "primary" | "secondary" | "destructive" | "accent-filled" | "accent-transparent" | "neutral-tinted" | "neutral-base" | "neutral-transparent";
        text?: string;
        "supporting-text"?: string;
        "start-icon"?: string;
        "end-icon"?: string;
        size?: "xs" | "sm" | "md" | "lg";
        type?: "button" | "submit" | "reset";
        disabled?: boolean | "";
        href?: string;
        "accessible-label"?: string;
        expandable?: boolean | "";
        expanded?: boolean | "";
        width?: string;
        onClick?: React.MouseEventHandler<HTMLElement>;
      }>;
      "nldd-side-navigation": CE<{
        "accessible-label"?: string;
      }>;
      "nldd-side-navigation-item": CE<{
        text?: string;
        icon?: string;
        href?: string;
        current?: boolean | "";
      }>;
      "nldd-side-navigation-section": CE<{
        heading?: string;
      }>;
    }
  }
}
