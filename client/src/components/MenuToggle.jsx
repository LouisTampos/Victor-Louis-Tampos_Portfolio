import { useState } from 'react'

export default function MenuToggle() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div>
      <button onClick={() => setIsOpen((prev) => !prev)}>
        {isOpen ? 'Close Menu' : 'Open Menu'}
      </button>

      {isOpen && <p>Menu is open!</p>}
    </div>
  )
}
