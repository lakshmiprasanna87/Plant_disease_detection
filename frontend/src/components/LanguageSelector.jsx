import React from 'react';

export default function LanguageSelector({ language = 'en', onChange }) {
  return (
    <select
      value={language}
      onChange={(e) => onChange && onChange(e.target.value)}
      aria-label="Select Language"
    >
      <option value="en">English</option>
      <option value="hi">Hindi</option>
      <option value="te">Telugu</option>
    </select>
  );
}
