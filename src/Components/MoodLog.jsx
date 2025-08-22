export default function MoodLog({ moods }) {
  return (
    <div className="mt-6">
      <h2 className="text-xl font-semibold text-gray-700 mb-3">📅 Mood Log</h2>
      {moods.length === 0 ? (
        <p className="text-gray-500">No moods logged yet. Pick one above!</p>
      ) : (
        <ul className="space-y-2">
          {moods.map((entry, idx) => (
            <li
              key={idx}
              className="flex justify-between items-center bg-gray-100 rounded-lg px-4 py-2"
            >
              <span className="text-gray-600">{entry.date}</span>
              <span className="text-2xl">{entry.mood}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
