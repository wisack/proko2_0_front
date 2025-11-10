
import React, { useEffect, useState } from 'react'
import { CircularProgressbarWithChildren, buildStyles } from 'react-circular-progressbar'
import { IoIosPaper, IoMdTime } from "react-icons/io"
import {getTuntiRajat} from '../../services/plans'
const CircularProgressBar = ({ occasions, styleInfo, language, trans, user }) => {
    const [maxTuutorointiHours, setMaxTuutorointiHours] = useState(0);

    //console.log(user)
    useEffect(() => {
        const getHoursLimits = async () => {
            try {
                let selectLanguage;
                if (user) {
                if (user.science === "International students" || user.intScience) {
                    selectLanguage = 'en';
                } else {
                    selectLanguage = 'fi';
                }
                const limits = await getTuntiRajat(selectLanguage);
                setMaxTuutorointiHours(limits.tuutorointiRaja);
            }
            } catch (error) {
                console.error('Error fetching hour limits:', error);
            }
        };
        getHoursLimits();
    }, []);

    const barOccasions = occasions ? occasions : []
    const kertymäTunnit = (occasions) => {
        let kertymä = 0
        occasions.forEach(occasion => {
            if (occasion.suoritettu) {
                kertymä += occasion.kesto / 60
                kertymä += occasion.sisallytysKesto / 60
            }
        })
        return [kertymä, kertymä.toFixed(1)]
    }

    let [kertymä, tunnit] = kertymäTunnit(barOccasions)

    const suoritusProsentti = (occasions) => {
        const ohjauskerrat = occasions
        const suoritukset = ohjauskerrat.filter(ohjauskerta => ohjauskerta.suoritettu === true)
        return [(suoritukset.length / ohjauskerrat.length), ohjauskerrat.length, suoritukset.length]
    }

    let [percentage, ohjauskerrat, suoritukset] = suoritusProsentti(barOccasions)

    const getDivStyle = (styleInfo) => {
        if (styleInfo === 'bigicons') {
            return { fontSize: 22, marginTop: -5 }
        } else if (styleInfo === 'smallicons') {
            return { fontSize: 20, marginTop: -2 }
        }
        return null
    }
    const getIoStyle = (styleInfo) => {
        if (styleInfo === 'bigicons') {
            return { width: 55, height: 55, marginTop: -5 }
        } else if (styleInfo === 'smallicons') {
            return { width: 22, height: 22, marginTop: -5 }
        }
        return null

    }
    return (
        <div className="circularProgressCollector">
            <div className="circularProgressContainer">
                <h2>{trans['Palautukset']}</h2>
                <CircularProgressbarWithChildren value={percentage} maxValue={1} styles={buildStyles({ trailColor: "rgb(100,100,100)", pathColor: percentage === 1 ? 'rgb(62,152,50)' : 'rgb(62,152, 240' })}>
                    <IoIosPaper style={getIoStyle(styleInfo)} />
                    <div style={getDivStyle(styleInfo)}>
                        {`${suoritukset}/${ohjauskerrat}`}
                    </div>
                </CircularProgressbarWithChildren>
            </div>
            <div className="circularProgressContainer">
                <h2>{trans['Kertyma']}</h2>
                <CircularProgressbarWithChildren maxValue={user ? maxTuutorointiHours: 0} value={kertymä} styles={buildStyles({ trailColor: "rgb(100,100,100)", pathColor: kertymä >= 10 ? 'rgb(62,152,50)' : 'rgb(62,152, 240' })}>
                    <IoMdTime style={getIoStyle(styleInfo)} />
                    <div style={getDivStyle(styleInfo)}>
                        {tunnit}h
                    </div>
                </CircularProgressbarWithChildren>
            </div>
        </div>)
}

export default CircularProgressBar