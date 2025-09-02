import React from 'react'

export default function Category() {
  return (
<div className="flex justify-center gap-4 py-20 bg-gradient-to-r from-black via-purple-900 to-black">
  <button className="px-6 py-3 bg-purple-700  hover:bg-yellow-400 hover:text-black rounded-lg font-semibold transition">
    Trending
  </button>
  <button className="px-6 py-3 bg-purple-700 hover:bg-yellow-400 hover:text-black rounded-lg font-semibold transition">
    Esports
  </button>
  <button className="px-6 py-3 bg-purple-700 hover:bg-yellow-400 hover:text-black rounded-lg font-semibold transition">
    Reviews
  </button>
</div>
  )
}
