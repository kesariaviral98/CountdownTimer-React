import { useState, useEffect, useRef } from 'react'
import './App.css'

const RADIUS = 90
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

function fmt(s) {
  const m = Math.floor(s / 60).toString().padStart(2, '0')
  const sec = (s % 60).toString().padStart(2, '0')
  return `${m}:${sec}`
}

export default function App() {
  const [total, setTotal] = useState(60)
  const [seconds, setSeconds] = useState(60)
  const [running, setRunning] = useState(false)
  const [finished, setFinished] = useState(false)
  const [inputVal, setInputVal] = useState('60')
  const intervalRef = useRef(null)

  useEffect(() => {
    if (!running) return
    intervalRef.current = setInterval(() => {
      setSeconds(s => {
        if (s <= 1) {
          clearInterval(intervalRef.current)
          setRunning(false)
          setFinished(true)
          return 0
        }
        return s - 1
      })
    }, 1000)
    return () => clearInterval(intervalRef.current)
  }, [running])

  const start = () => {
    setFinished(false)
    setRunning(true)
  }

  const stop = () => setRunning(false)

  const reset = () => {
    setRunning(false)
    setFinished(false)
    setSeconds(total)
  }

  const applyDuration = () => {
    const val = Math.max(1, Math.min(5999, parseInt(inputVal) || 60))
    setTotal(val)
    setSeconds(val)
    setRunning(false)
    setFinished(false)
    setInputVal(String(val))
  }

  const dashOffset = CIRCUMFERENCE * (1 - seconds / total)

  return (
    <div className="app">
      <div className={`card${finished ? ' card--finished' : ''}`}>
        <h1 className="title">Countdown Timer</h1>

        <div className="ring-wrap">
          <svg className="ring" viewBox="0 0 200 200">
            <circle className="ring-track" cx="100" cy="100" r={RADIUS} />
            <circle
              className="ring-fill"
              cx="100" cy="100" r={RADIUS}
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={dashOffset}
            />
          </svg>
          <span className={`time${finished ? ' time--done' : ''}`}>{fmt(seconds)}</span>
        </div>

        <div className="controls">
          <button className="btn btn--start" onClick={start} disabled={running || seconds === 0}>
            Start
          </button>
          <button className="btn btn--pause" onClick={stop} disabled={!running}>
            Pause
          </button>
          <button className="btn btn--reset" onClick={reset}>
            Reset
          </button>
        </div>

        <div className="set-row">
          <input
            className="set-input"
            type="number"
            min="1"
            max="5999"
            value={inputVal}
            onChange={e => setInputVal(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && applyDuration()}
            disabled={running}
          />
          <span className="set-unit">sec</span>
          <button className="btn btn--set" onClick={applyDuration} disabled={running}>
            Set
          </button>
        </div>
      </div>
    </div>
  )
}
