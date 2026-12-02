import React from 'react';

// Stores the date as "YYYY-MM-DD" (or '' when cleared), the native date input's format.
const DateField = ({ label, value, onChange }) => (
  <label className="admin-field">
    <span className="admin-field-label">{label}</span>
    <input
      type="date"
      className="admin-input"
      value={value || ''}
      onChange={(e) => onChange(e.target.value)}
    />
  </label>
);

export default DateField;
