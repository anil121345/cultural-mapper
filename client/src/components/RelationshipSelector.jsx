import React from 'react';

const RelationshipSelector = ({ value, onChange }) => {
  const relationships = [
    'Peer-to-Peer',
    'Subordinate-to-Superior',
    'Superior-to-Subordinate',
    'Client-to-Vendor',
    'Vendor-to-Client'
  ];

  return (
    <div className="mb-4">
      <label htmlFor="relationship" className="block text-sm font-medium text-gray-700 mb-2">
        Relationship Type
      </label>
      <select
        id="relationship"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        required
      >
        <option value="">Select a relationship...</option>
        {relationships.map((relationship) => (
          <option key={relationship} value={relationship}>
            {relationship}
          </option>
        ))}
      </select>
    </div>
  );
};

export default RelationshipSelector;
