import {useEffect, useState} from "react";

export default function SearchBar({ initialValue, onChange, delay = 300 }) {
    const [text, setText] = useState(initialValue ?? '')

    // Debounce propagation to the parent
    useEffect(() => {
        const t = setTimeout(() => onChange(text), delay)
        return () => clearTimeout(t)
    }, [text, delay, onChange])

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search tasks..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        aria-label="Search tasks"
      />
    </div>
  )
}
