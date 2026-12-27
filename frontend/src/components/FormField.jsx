import React from 'react';

export default function FormField({ label, type, value, onChange, required, children }) {
  return (
    <label className="form-field">
      {label}{required && ' *'}
      {type === 'select' ? (
        <select value={value || ''} onChange={onChange} required={required}>
          <option value="">Choisir...</option>
          {children}
        </select>
      ) : (
        <input type={type || 'text'} value={value || ''} onChange={onChange} placeholder={label} required={required} />
      )}
    </label>
  );
}
