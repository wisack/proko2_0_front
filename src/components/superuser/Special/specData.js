
const thickness = 25

// ------------------ local functions for datavis and error prevention
export const palautePerOppilas = (science) => {
    if (!science.oppilaatYht || !science.palautteet || science.palautteet === 0) {
        return 0
    }
    return (science.palautteet / science.oppilaatYht)
}
export const suhteellinenPalaute = (groups) => {
    let palaute = 0
    groups.forEach(science => {
        if (science.palautteet && science.oppilaatYht > 0) {
            palaute += science.palautteet / science.oppilaatYht
        }
    });
    return palaute
}
const suhteellinenKertyma = (groups) => {
    let kertyma = 0
    groups.forEach(science => {
        if (science.minuuttikertyma && science.ryhmia > 0) {
            kertyma += science.minuuttikertyma / science.ryhmia
        }
    });
    return kertyma
}
const pidetytPerOhjaajat = (science) => {
    if (!science || !science.pidetytTilaisuudet || !science.ryhmia || science.ryhmia === 0) {
        return 0
    }
    return (science.pidetytTilaisuudet / science.ryhmia).toFixed(1)

}
const tunnit = (science) => {
    if (!science || !science.minuuttikertyma) {
        return 0
    }
    return (science.minuuttikertyma / 60).toFixed(1)
}
const kertymaPerOhjaaja = (science) => {
    if (!science || !science.minuuttikertyma || !science.ryhmia || science.ryhmia === 0) {
        return 0
    }
    return ((science.minuuttikertyma) / science.ryhmia)
}
// -----------------------------------
/* 
// @Remove this, Currently not used since we use getAllGroupInfoFromArchive(), which gets the same info but from archived data. 
// this gets groupinfo from the current groups 
export const getAllGroupInfo = (groupsdata) => {
    const data = {
        totalfeedback: 0,
        totalMinutes: 0,
        totalStudents: 0,
        totalGroups: 0
    }
    for (let index = 0; index < groupsdata.length; index++) {
        const science = groupsdata[index];
        data.totalfeedback += science.palautteet
        data.totalMinutes += science.minuuttikertyma
        data.totalStudents += science.oppilaatYht
        data.totalGroups += science.ryhmia
    }
    return data
}
*/
//----------------------------------------
export const occasionData = (scienceLabels, groupsdata) => ({
    labels: scienceLabels,
    datasets: [
        {
            label: 'Pidetyt ohjaustilaisuudet',
            data: groupsdata.map(g => g.pidetytTilaisuudet),
            backgroundColor: ['red'],
            barThickness: thickness
        },
        {
            label: 'Pidettyjä per ohjaaja',
            data: groupsdata.map(g => pidetytPerOhjaajat(g)),
            backgroundColor: ['blue'],
            barThickness: thickness
        },
        {
            label: 'Ohjaustunteja',
            data: groupsdata.map(g => tunnit(g)),
            backgroundColor: ['green'],
            barThickness: thickness
        },
        {
            label: 'Ohjaustunteja per ohjaaja',
            data: groupsdata.map(g => (kertymaPerOhjaaja(g) / 60).toFixed(1)),
            backgroundColor: ['black'],
            barThickness: thickness
        },
    ],
})

export const groupAndStudentData = (scienceLabels, groupsdata) => ({
    labels: scienceLabels,
    datasets: [
        {
            label: 'ryhmät',
            data: groupsdata.map(g => g.ryhmia),
            backgroundColor: ['red'],
            barThickness: thickness
        },
        {
            label: 'oppilaat',
            data: groupsdata.map(g => g.oppilaatYht),
            backgroundColor: ['blue'],
            barThickness: thickness
        },
    ],
})

export const feedBackData = (scienceLabels, groupsdata) => ({
    labels: scienceLabels,
    datasets: [
        {
            label: 'vaatii kehittämistä',
            data: groupsdata.map(g => g.needsimproving),
            backgroundColor: ['red'],
            barThickness: thickness
        },
        {
            label: 'ok',
            data: groupsdata.map(g => g.ok),
            backgroundColor: ['blue'],
            barThickness: thickness
        },
        {
            label: 'hyvä',
            data: groupsdata.map(g => g.good),
            backgroundColor: ['green'],
            barThickness: thickness
        },
        {
            label: 'total',
            data: groupsdata.map(g => g.palautteet),
            backgroundColor: ['black'],
            barThickness: thickness
        },
        {
            label: 'palautetta per oppilas',
            data: groupsdata.map(g => palautePerOppilas(g).toFixed(1)),
            backgroundColor: ['gray'],
            barThickness: thickness
        },

    ],
})
export const piePalaute = (scienceLabels, groupsdata) => ({
    labels: scienceLabels,
    datasets: [
        {
            label: 'palautteet',
            data: groupsdata.map(g => ((palautePerOppilas(g) / suhteellinenPalaute(groupsdata)) * 100).toFixed(1)),
            backgroundColor: ['red', 'purple', 'blue', 'orange', 'black', 'yellow'],
            barThickness: thickness
        }
    ],
})
export const palautePoikkeamaKeskiarvosta = (scienceLabels, groupsdata, allGroupInfo) => ({
    labels: scienceLabels,
    datasets: [
        {
            label: 'Poikkeama',
            data: groupsdata.map(g => (palautePerOppilas(g) - (allGroupInfo.totalfeedback / allGroupInfo.totalStudents)).toFixed(2)),
            backgroundColor: ['red', 'purple', 'blue', 'orange', 'black', 'yellow'],
            borderWidth: 1,
        },
    ],
});
export const pieMinuuttikertyma = (scienceLabels, groupsdata) => ({
    labels: scienceLabels,
    datasets: [
        {
            label: 'kertyma',
            data: groupsdata.map(g => ((kertymaPerOhjaaja(g) / suhteellinenKertyma(groupsdata)) * 100).toFixed(1)),
            backgroundColor: ['red', 'purple', 'blue', 'orange', 'black', 'yellow'],
            barThickness: thickness
        }
    ],
})
export const tuntikertymaPoikkeamaKeskiarvosta = (scienceLabels, groupsdata, allGroupInfo) => ({
    labels: scienceLabels,
    datasets: [
        {
            label: 'Poikkeama',
            data: groupsdata.map(g => ((kertymaPerOhjaaja(g) - (allGroupInfo.totalMinutes / allGroupInfo.totalGroups)) / 60).toFixed(2)),
            backgroundColor: ['red', 'purple', 'blue', 'orange', 'black', 'yellow'],
            borderWidth: 1,
        },
    ],
});
