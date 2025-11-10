import React, { useEffect, useState } from 'react';
import storage from '../../utils/storage';

const TokenTimeCounter = ({ tokenTime, handleRefresh, handleLogout, user, trans }) => {
    const [counter, setCounter] = useState(tokenTime)
    const MINTIME = 60 //seconds, clock shows 0 min and enough time left in token to autosave

    useEffect(() => {
        setCounter(tokenTime)
    }, [tokenTime])
    useEffect(() => {
        let mounted = true
        const mytimer = () => {
            setTimeout(() => {
                if (counter >= MINTIME && mounted) {
                    setCounter(counter - 1)
                }
            }, 1000);
        }
        counter >= MINTIME && mytimer()
        return () => { clearTimeout(mytimer); mounted = false }
    }, [counter])

    useEffect(() => {
        if (counter <= MINTIME) {
            if (storage.tokenTime() < 60) {
                handleLogout(true) //logout with autosave (true) last active card
            }
        }
    }, [counter, handleLogout])

    const counterInfo = trans['Istunto']
    const sessionRefreshStyle = {
        visibility: counter < 1800 && counter > 0 ? "visible" : "hidden"
    }

    const updateTime = () => {
        handleRefresh()
    }

    return (
        <div>
            <div className="sessionCounter"><button className="sessionRefreshButton" style={sessionRefreshStyle} onClick={() => updateTime()}>{trans['uudista']}</button><div className="sessionCounterInfo">{counterInfo}</div> {Math.floor(counter / 60)} min</div>
        </div>)
}

export default TokenTimeCounter
