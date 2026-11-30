import { isBookableSpecialty, SPECIALTY_GROUPS } from '../lib/specialties';

export default function SpecialtySelect({
  id,
  value,
  onChange,
  disabled = false,
  includeAll = false,
  allLabel = 'All specialties',
  showAvailability = false,
  className = 'input',
  ariaLabel,
  style,
}) {
  return (
    <select
      id={id}
      className={className}
      style={style}
      value={value}
      disabled={disabled}
      aria-label={ariaLabel}
      onChange={(event) => onChange(event.target.value)}
    >
      {includeAll ? <option value="all">{allLabel}</option> : null}
      {SPECIALTY_GROUPS.map((group) => (
        <optgroup key={group.id} label={group.label}>
          {group.specialties.map((specialty) => {
            const bookable = isBookableSpecialty(specialty.id);
            const label = showAvailability && !bookable
              ? `${specialty.label} — coming soon`
              : specialty.label;
            // Keep the current coming-soon value selectable so a deep link is not
            // snapped back to Psychiatrist. Every other closed branch stays visible
            // and cannot be chosen for a new request.
            const lockedClosed = showAvailability && !bookable && specialty.id !== value;
            return (
              <option key={specialty.id} value={specialty.id} disabled={lockedClosed}>
                {label}
              </option>
            );
          })}
        </optgroup>
      ))}
    </select>
  );
}
