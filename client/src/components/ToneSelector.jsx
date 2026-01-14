import React from 'react';

const ToneSelector = ({ value, onChange }) => {
  const tones = [
    'Urgent',
    'Formal',
    'Casual',
    'Diplomatic',
    'Urgent but Respectful'
  ];

  return (
    <div className="mb-4">
      <label htmlFor="tone" className="block text-sm font-medium text-gray-700 mb-2">
        Tone Setting
      </label>
      <select
        id="tone"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        required
      >
        <option value="">Select a tone...</option>
        {tones.map((tone) => (
          <option key={tone} value={tone}>
            {tone}
          </option>
        ))}
      </select>
    </div>
  );
};

export default ToneSelector;
