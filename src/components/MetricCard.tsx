import "@nldd/design-system/card";
import "@nldd/design-system/icon";

interface MetricCardProps {
  value: string | number;
  label: string;
  sub?: string;
  icon?: string;
  href?: string;
}

export default function MetricCard({
  value,
  label,
  sub,
  icon,
  href,
}: MetricCardProps) {
  const inner = (
    <nldd-card>
      <div className="rp-card-body">
        <div className="rp-metric-top">{icon && <nldd-icon name={icon} />}</div>
        <div className="rp-metric-value">{value}</div>
        <div className="rp-metric-label">{label}</div>
        {sub && <div className="rp-metric-sub">{sub}</div>}
      </div>
    </nldd-card>
  );

  if (href) {
    return (
      <a href={href} className="rp-metric-link">
        {inner}
      </a>
    );
  }
  return <div className="rp-metric-link">{inner}</div>;
}
