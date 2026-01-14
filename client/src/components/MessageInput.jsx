import React from 'react';

const MessageInput = ({ value, onChange }) => {
  const maxLength = 5000;
  const currentLength = value.length;

  return (
    <div className="mb-4">
      <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
        Your Message
      </label>
      <textarea
        id="message"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-y"
        rows="8"
        placeholder="Enter your message here..."
        maxLength={maxLength}
        required
      />
      <div className="mt-1 text-sm text-gray-500 text-right">
        {currentLength} / {maxLength} characters
      </div>
    </div>
  );
};

export default MessageInput;
