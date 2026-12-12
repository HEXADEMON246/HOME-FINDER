import "./SectionHeader.css";

const SectionHeader = ({
  subtitle,
  title,
  description,
  align = "center",
  action,
}) => {
  return (
    <div className={`section-header section-header--${align}`}>
      <div className="section-header-content">
        {subtitle && <span className="section-subtitle">{subtitle}</span>}
        {title && <h2 className="section-title">{title}</h2>}
        {description && <p className="section-desc">{description}</p>}
      </div>
      {action && <div className="section-header-action">{action}</div>}
    </div>
  );
};

export default SectionHeader;
