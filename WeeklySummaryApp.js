import React, { useState } from 'react';

// Simple heuristics for automatic feedback
function generateFeedback(summary) {
  const lower = summary.toLowerCase();
  if (lower.includes('עייפ') || lower.includes('tired')) {
    return 'שימו לב לעומס, מומלץ לשלב ימי מנוחה נוספים.';
  }
  if (lower.includes('פציעה') || lower.includes('injured')) {
    return 'יש להוריד עומס ולהתייעץ עם איש מקצוע במידת הצורך.';
  }
  if (lower.includes('קשה') || lower.includes('hard')) {
    return 'מצוין! המשיכו להעלות את רמת הקושי בהדרגה.';
  }
  return 'עבודה יפה! המשיכו כך.';
}

const WeeklySummaryApp = () => {
  const [name, setName] = useState('');
  const [summary, setSummary] = useState('');
  const [schedule, setSchedule] = useState('');
  const [entries, setEntries] = useState([]);

  const handleAdd = () => {
    if (!name.trim() || !summary.trim() || !schedule.trim()) {
      return;
    }
    const feedback = generateFeedback(summary);
    const newEntry = { name, summary, schedule, feedback };
    setEntries([...entries, newEntry]);
    setName('');
    setSummary('');
    setSchedule('');
  };

  return (
    <div className="p-4 max-w-3xl mx-auto font-sans text-right">
      <h1 className="text-2xl font-bold mb-4 text-blue-800 text-center">
        סיכומי שבוע למתאמנים
      </h1>
      <div className="bg-gray-50 p-4 rounded-lg shadow-md mb-6">
        <div className="mb-2">
          <label className="block mb-1">שם מתאמן:</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border p-2 rounded"
            placeholder="הקלד שם"
          />
        </div>
        <div className="mb-2">
          <label className="block mb-1">סיכום שבוע:</label>
          <textarea
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            className="w-full border p-2 rounded"
            placeholder="פרט את סיכום האימון השבועי"
          />
        </div>
        <div className="mb-2">
          <label className="block mb-1">לוז לשבוע הקרוב:</label>
          <textarea
            value={schedule}
            onChange={(e) => setSchedule(e.target.value)}
            className="w-full border p-2 rounded"
            placeholder="פרט את הלוז לשבוע הבא"
          />
        </div>
        <button
          onClick={handleAdd}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          הוסף סיכום
        </button>
      </div>

      {entries.map((entry, index) => (
        <div key={index} className="bg-white rounded shadow-md p-4 mb-4">
          <h2 className="text-xl font-semibold text-blue-700 mb-2">{entry.name}</h2>
          <p className="mb-1">
            <span className="font-semibold">סיכום:</span> {entry.summary}
          </p>
          <p className="mb-1">
            <span className="font-semibold">לוז לשבוע הקרוב:</span> {entry.schedule}
          </p>
          <p className="mb-1 text-green-700">
            <span className="font-semibold">פידבק אוטומטי:</span> {entry.feedback}
          </p>
        </div>
      ))}
    </div>
  );
};

export default WeeklySummaryApp;
