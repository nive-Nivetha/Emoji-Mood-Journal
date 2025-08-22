const emojis = ["😀", "😢", "😡", "😴", "😍", "🤔", "😎"];

export default function MoodPicker({ onPick }) {
  return (
    <div className="text-center mb-6">
      <h2 className="text-xl font-semibold mb-3 text-gray-700">
        How are you feeling Now?
      </h2>
      <div className="flex flex-wrap justify-center gap-3">
        {emojis.map((emoji, idx) => (
          <button
            key={idx}
            onClick={() => onPick(emoji)}
            className="text-3xl hover:scale-125 transition-transform"
          >
            {emoji}
          </button>
        ))}
      </div>
    </div>
  );
}
