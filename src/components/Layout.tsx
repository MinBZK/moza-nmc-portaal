import "@nldd/design-system/page";
import "@nldd/design-system/icon";
import "@nldd/design-system/breadcrumbs";
import { useLocation, useNavigate } from "react-router-dom";
import type { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";
import "../layout.css";

const NAV_SECTIONS = [
  {
    items: [{ label: "Home", icon: "home", href: "/" }],
  },
  {
    group: "Persoonlijk",
    items: [
      { label: "Mijn overzicht", icon: "user", href: "/mijn-overzicht" },
      { label: "API tokens", icon: "code", href: "/api-tokens" },
    ],
  },
  {
    group: "Applicaties",
    items: [
      { label: "Applicaties", icon: "rectangle-stack", href: "/applicaties" },
    ],
  },
  {
    group: "Algemeen",
    items: [{ label: "Over de portaal", icon: "info", href: "/over" }],
  },
];

const ALL_ITEMS = NAV_SECTIONS.flatMap((s) => s.items).filter(
  (i) => i.href !== "/",
);

function useBreadcrumbs(pathname: string) {
  const HOME = { label: "Home", href: "/" };
  if (pathname === "/") {
    return [HOME, { label: "Overzicht", href: "/" }];
  }
  const current = ALL_ITEMS.find((i) => i.href === pathname);
  return [
    HOME,
    ...(current ? [{ label: current.label, href: current.href }] : []),
  ];
}

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const crumbs = useBreadcrumbs(pathname);

  function handleBreadcrumbClick(e: React.MouseEvent) {
    const a = (e.target as HTMLElement).closest(
      "a[href]",
    ) as HTMLAnchorElement | null;
    if (!a) return;
    const href = a.getAttribute("href");
    if (href?.startsWith("/")) {
      e.preventDefault();
      navigate(href);
    }
  }

  return (
    <nldd-page sticky-header="" background="base">
      <Header />

      <div className="rp-shell">
        <div className="rp-shell-grid">
          <nav className="rp-sidenav" aria-label="Hoofdnavigatie">
            {NAV_SECTIONS.map((section, i) => (
              <div key={i}>
                {section.group && (
                  <p className="rp-sidenav-group">{section.group}</p>
                )}
                <ul>
                  {section.items.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        className={pathname === item.href ? "rp-active" : ""}
                        onClick={(e) => {
                          e.preventDefault();
                          navigate(item.href);
                        }}
                      >
                        <nldd-icon name={item.icon} aria-hidden="true" />
                        <span>{item.label}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <main className="rp-main" id="hoofdinhoud" tabIndex={-1}>
            <nldd-breadcrumbs
              onClick={handleBreadcrumbClick}
              style={{ marginBottom: "1.25rem", display: "block" }}
            >
              {crumbs.map((crumb, i) => (
                <nldd-breadcrumbs-item
                  key={i}
                  text={crumb.label}
                  href={i < crumbs.length - 1 ? crumb.href : undefined}
                  current={i === crumbs.length - 1}
                />
              ))}
            </nldd-breadcrumbs>
            {children}
          </main>
        </div>
      </div>

      <Footer />
    </nldd-page>
  );
}
