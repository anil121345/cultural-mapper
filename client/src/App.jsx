import React, { useState } from 'react';
import RegionDropdown from './components/RegionDropdown';
import RelationshipSelector from './components/RelationshipSelector';
import ToneSelector from './components/ToneSelector';
import MessageInput from './components/MessageInput';
import ResultsPanel from './components/ResultsPanel';
import LoadingSpinner from './components/LoadingSpinner';

function App() {
  const [formData, setFormData] = useState({
    senderRegion: '',
    recipientRegion: '',
    relationship: '',
    tone: '',
    message: ''
  });
  
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch('http://localhost:3001/api/translate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to translate message');
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError(err.message || 'An error occurred while translating the message');
      console.error('Translation error:', err);
    } finally {
      setLoading(false);
    }
  };

  const isFormValid = () => {
    return (
      formData.senderRegion &&
      formData.recipientRegion &&
      formData.relationship &&
      formData.tone &&
      formData.message.trim().length > 0
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Cultural Mapper
          </h1>
          <p className="text-gray-600">
            Bridge cultural gaps with AI-powered message translation
          </p>
        </div>

        {/* Main Form */}
        <div className="bg-white rounded-lg shadow-lg p-6 md:p-8">
          <form onSubmit={handleSubmit}>
            <div className="grid md:grid-cols-2 gap-4">
              <RegionDropdown
                label="Sender's Region"
                id="sender-region"
                value={formData.senderRegion}
                onChange={(value) => setFormData({ ...formData, senderRegion: value })}
              />
              <RegionDropdown
                label="Recipient's Region"
                id="recipient-region"
                value={formData.recipientRegion}
                onChange={(value) => setFormData({ ...formData, recipientRegion: value })}
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <RelationshipSelector
                value={formData.relationship}
                onChange={(value) => setFormData({ ...formData, relationship: value })}
              />
              <ToneSelector
                value={formData.tone}
                onChange={(value) => setFormData({ ...formData, tone: value })}
              />
            </div>

            <MessageInput
              value={formData.message}
              onChange={(value) => setFormData({ ...formData, message: value })}
            />

            {/* Error Message */}
            {error && (
              <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-red-700">
                  <strong>Error:</strong> {error}
                </p>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={!isFormValid() || loading}
              className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              {loading ? 'Translating...' : 'Translate Message'}
            </button>
          </form>

          {/* Loading State */}
          {loading && <LoadingSpinner />}

          {/* Results */}
          {!loading && result && <ResultsPanel result={result} />}
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-gray-600 text-sm">
          <p>Powered by Google Gemini AI</p>
          <p className="mt-2">
            Based on frameworks by Erin Meyer (The Culture Map) and Geert Hofstede
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
