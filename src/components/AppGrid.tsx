import { GRID_APPS } from '@constants'
import React from 'react'

export default function AppGrid() {
  return (
    <div className='app-grid'>
      <div className='app-grid_container'>
        {GRID_APPS.map(
          ({ id, name, icon, }) => (
            <div key={id} className={"relative flex-col justify-center items-center flex"}>
              <button type="button" className="app-icon" aria-label={name} 
              onClick={() => {}}
              >
                <img
                  src={`/images/${icon}`}
                  alt={name}
                  loading="lazy"
                />
              </button>
              <p>{name}</p>
            </div>
          ),
        )}
      </div>
    </div>
  )
}
