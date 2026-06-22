import "@nldd/design-system/page-footer";

export default function Footer() {
  return (
    <nldd-page-footer>
      <nldd-page-footer-legal-bar slot="legal-bar" accessible-label="Juridisch">
        <nldd-page-footer-legal-bar-item
          slot="start"
          text="Notificatie Management portaal — demo / mock-up"
        />
        <nldd-page-footer-legal-bar-item
          slot="end"
          text="Toegankelijkheid"
          href="/standaarden"
        />
      </nldd-page-footer-legal-bar>
    </nldd-page-footer>
  );
}
