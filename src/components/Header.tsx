import "@nldd/design-system/top-navigation-bar";
import "@nldd/design-system/menu-bar";
import "@nldd/design-system/menu-bar-item";
import "@nldd/design-system/menu";
import { useTheme } from "../hooks/useTheme";
import type { Theme } from "../hooks/useTheme";

const THEME_ICONS: Record<Theme, string> = {
  system: "day",
  light: "light-mode",
  dark: "dark-mode",
};

export default function Header() {
  const { theme, setTheme } = useTheme();

  return (
    <nldd-top-navigation-bar
      logo-title="Notificatie Management portaal"
      logo-subtitle="voor overheidsorganisaties"
      logo-href="/"
      website-href="/"
    >
      <nldd-menu-bar slot="utility">
        {/* <nldd-menu-bar-item text="Zoeken" icon="search" />

        <nldd-menu-bar-item text="Notificaties" icon="envelope" />

        <nldd-menu-bar-item text="Nieuw" icon="plus" expandable="">
          <nldd-menu>
            <nldd-menu-item text="Nieuwe applicatie" />
            <nldd-menu-item text="Dienst afnemen" />
            <nldd-menu-item text="Werkplek uitrollen" />
            <nldd-menu-item text="Fleet-campagne" />
          </nldd-menu>
        </nldd-menu-bar-item> */}

        <nldd-menu-bar-item
          text="Thema"
          icon={THEME_ICONS[theme]}
          expandable={true}
        >
          <nldd-menu>
            <nldd-menu-item
              text="Systeem"
              type="radio"
              selected={theme === "system"}
              onClick={() => setTheme("system")}
            />
            <nldd-menu-item
              text="Licht"
              type="radio"
              selected={theme === "light"}
              onClick={() => setTheme("light")}
            />
            <nldd-menu-item
              text="Donker"
              type="radio"
              selected={theme === "dark"}
              onClick={() => setTheme("dark")}
            />
          </nldd-menu>
        </nldd-menu-bar-item>

        <nldd-menu-bar-item
          text="Annette van der Linden"
          icon="person-circle"
          expandable=""
        />
      </nldd-menu-bar>
    </nldd-top-navigation-bar>
  );
}
