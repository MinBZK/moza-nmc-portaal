import "@nldd/design-system/button";
import "@nldd/design-system/card";
import "@nldd/design-system/container";
import "@nldd/design-system/collection";
import "@nldd/design-system/icon";
import "@nldd/design-system/tag";
import MetricCard from "../components/MetricCard";

const APPS = [
  {
    id: "1",
    name: "Notificatiedienst",
    stack: "Node.js · PostgreSQL · Redis",
    status: "actief",
    tags: ["productie", "API"],
  },
  {
    id: "2",
    name: "Berichtencentrale",
    stack: "Python · RabbitMQ",
    status: "actief",
    tags: ["productie"],
  },
];

const STATUS_ROWS = [
  { label: "Uptime (30 dagen)", value: "99,8 %" },
  { label: "Gemiddelde latentie", value: "42 ms" },
  { label: "Fouten (24 u)", value: "3" },
  { label: "Actieve verbindingen", value: "128" },
];

const NOTIF_ROWS = [
  { label: "Verstuurd vandaag", value: "24" },
  { label: "In de wachtrij", value: "2" },
  { label: "Mislukt (24 u)", value: "0" },
  { label: "Gem. bezorgingstijd", value: "1,2 s" },
];

export default function Applicaties() {
  return (
    <div className="rp-page">
      <div className="rp-page-head">
        <h1 className="rp-page-title">Applicaties</h1>
        <nldd-button
          variant="primary"
          start-icon="add"
          text="Nieuwe applicatie"
        />
      </div>

      {/* Metric cards — nldd-container supports column-count + gap, nldd-collection does not */}
      <nldd-container layout="grid" column-count="3" gap="16">
        <MetricCard
          value="2"
          label="applicaties"
          icon="rectangle-stack"
          href="/applicaties"
        />
        <MetricCard
          value="400"
          label="notificaties verstuurd in totaal"
          icon="email"
        />
        <MetricCard
          value="2"
          label="waarschuwingen"
          sub="vereisen aandacht"
          icon="exclamation-triangle"
          href="/applicaties"
        />
      </nldd-container>

      {/* App cards — nldd-collection auto-fits based on item-width */}
      <nldd-collection
        layout="grid"
        item-width="340px"
        style={{ marginTop: "1.5rem" }}
      >
        {APPS.map((app) => (
          <a
            key={app.id}
            href={`/applicaties/${app.id}`}
            className="rp-app-card-link"
          >
            <nldd-card>
              <div className="rp-card-body">
                <div className="rp-section-head">
                  <div className="rp-app-head">
                    <nldd-icon name="rectangle-stack" />
                    <strong>{app.name}</strong>
                  </div>
                  <nldd-tag
                    color={app.status === "actief" ? "success" : "neutral"}
                    size="sm"
                  >
                    {app.status}
                  </nldd-tag>
                </div>
                <div className="rp-app-stack">{app.stack}</div>
                <div className="rp-app-tags" style={{ marginTop: "0.75rem" }}>
                  {app.tags.map((t) => (
                    <nldd-tag key={t} color="neutral" size="sm">
                      {t}
                    </nldd-tag>
                  ))}
                </div>
              </div>
            </nldd-card>
          </a>
        ))}
      </nldd-collection>

      {/* Status cards */}
      <nldd-container
        layout="grid"
        column-count="2"
        gap="16"
        style={{ marginTop: "1.5rem" }}
      >
        <nldd-card accessible-label="Platformstatus">
          <div className="rp-card-body">
            <div className="rp-section-head" style={{ marginBottom: "1rem" }}>
              <strong>Platformstatus</strong>
              <nldd-tag color="success" size="sm">
                operationeel
              </nldd-tag>
            </div>
            <ul className="rp-wp-meta">
              {STATUS_ROWS.map((r) => (
                <li key={r.label}>
                  <span>{r.label}</span>
                  <strong>{r.value}</strong>
                </li>
              ))}
            </ul>
          </div>
        </nldd-card>

        <nldd-card accessible-label="Notificatiestatistieken">
          <div className="rp-card-body">
            <div className="rp-section-head" style={{ marginBottom: "1rem" }}>
              <strong>Notificatiestatistieken</strong>
            </div>
            <ul className="rp-wp-meta">
              {NOTIF_ROWS.map((r) => (
                <li key={r.label}>
                  <span>{r.label}</span>
                  <strong>{r.value}</strong>
                </li>
              ))}
            </ul>
          </div>
        </nldd-card>
      </nldd-container>
    </div>
  );
}
