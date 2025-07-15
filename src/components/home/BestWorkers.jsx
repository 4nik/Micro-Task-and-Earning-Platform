import React, { useEffect, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCoins } from '@fortawesome/free-solid-svg-icons'
import workerPlaceholder from '../../assets/react.svg'

const BestWorkers = () => {
  const [workers, setWorkers] = useState([])

  useEffect(() => {
    // TODO: fetch real data from backend when ready
    const dummy = Array.from({ length: 6 }).map((_, i) => ({
      id: i + 1,
      name: `Worker ${i + 1}`,
      photo: workerPlaceholder,
      coins: Math.floor(Math.random() * 1000 + 100),
    }))
    setWorkers(dummy)
  }, [])

  return (
    <section className="max-w-6xl mx-auto py-16 px-4" data-theme="light">
      <h2 className="text-3xl font-bold text-center mb-10 flex items-center justify-center gap-2">
        <FontAwesomeIcon icon={faCoins} className="text-yellow-400" /> Top&nbsp;Workers
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {workers.map((w) => (
          <div key={w.id} className="card bg-base-200 shadow-md hover:shadow-lg transition-transform hover:-translate-y-1">
            <figure className="px-4 pt-4">
              <img src={w.photo} alt={w.name} className="rounded-full w-24 h-24 object-cover" />
            </figure>
            <div className="card-body items-center text-center">
              <h3 className="card-title">{w.name}</h3>
              <p className="flex items-center gap-1 text-accent">
                <FontAwesomeIcon icon={faCoins} className="text-yellow-400" /> {w.coins}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default BestWorkers 