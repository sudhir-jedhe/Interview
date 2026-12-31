'use client'

import { useState } from 'react'

export default function PrivateVariableSimulator() {
  const [person, setPerson] = useState(() => {
    let _name = 'John Doe'
    let _age = 30

    return {
      getName: () => _name,
      getAge: () => _age,
      setAge: (newAge: number) => {
        _age = newAge
      },
    }
  })

  const [newAge, setNewAge] = useState('')

  const handleSetAge = () => {
    const age = parseInt(newAge)
    if (!isNaN(age)) {
      person.setAge(age)
      setPerson({ ...person })
      setNewAge('')
    }
  }

  return (
    <div>
      <div>
        <h2>Private Variable Simulator</h2>
      </div>
      <div>
        <p className="mb-2">Name: {person.getName()}</p>
        <p className="mb-4">Age: {person.getAge()}</p>
        <div className="flex space-x-2">
          <input
            type="number"
            value={newAge}
            onChange={(e) => setNewAge(e.target.value)}
            placeholder="Enter new age"
          />
          <button onClick={handleSetAge}>Set Age</button>
        </div>
      </div>
    </div>
  )
}

