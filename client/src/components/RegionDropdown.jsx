import React from 'react';

const RegionDropdown = ({ label, value, onChange, id }) => {
  const regions = [
    'USA',
    'Japan',
    'Germany',
    'UAE',
    'Thailand',
    'Brazil',
    'UK',
    'France',
    'China',
    'India',
    'South Korea',
    'Mexico',
    'Canada',
    'Australia',
    'Singapore',
    'Netherlands',
    'Sweden',
    'Spain',
    'Italy',
    'Russia'
  ];

  return (
    <div className="mb-4">
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-2">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        required
      >
        <option value="">Select a region...</option>
        {regions.map((region) => (
          <option key={region} value={region}>
            {region}
          </option>
        ))}
      </select>
    </div>
  );
};

export default RegionDropdown;
