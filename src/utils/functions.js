import jwt from 'jsonwebtoken'
import storage from './storage'
import parseISO from 'date-fns/parseISO'
import { translator2 } from './languages';
import {fi, enGB} from 'date-fns/locale'

//----------------------------------------
//used for default date for statistics year selection
export const getCurrentActiveYearForStatistics = () => {
    const date = new Date();
    const year = date.getFullYear();
    const month = date.getMonth();

    return year;
    //return (month >= 4) ? year : year - 1;
}
//database doesn't have older data than this
export const getMinYearForStatistics = () => {
    return 2021;
}
//same as active year
export const getMaxYearForStatistics = () => {
    return getCurrentActiveYearForStatistics();
}
//----------------------------------------
export const getAccesibleStyle = (wantedStyle, isAccesible) => {
    if(isAccesible)
        wantedStyle += "_accessible";
    return wantedStyle;
}

export const getAdjustedContainerSize = (style, width) => {
    if(width < 650)
        return style + "_SMALL"

    if(width < 1100)
        return style + "_MEDIUM"
    
    return style + "_LARGE"
}

//----------------------------------------
//hue [0,360], saturation [0,1], lightness [0,1]
export const hsl_to_rgb = (h, s, l) => {
    const k = n => (n + h / 30) % 12;
    const a = s * Math.min(l, 1 - l);
    const f = n => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));

    const r = 255 * f(0)
    const g = 255 * f(8)
    const b = 255 * f(4)

    return `rgb(${r}, ${g}, ${b})`
}
//main colors
export const getColors_good_ok_bad = () => {
    return ["green", "orange", "red"];
}
export const getColors_good_bad = () => {
    return ["green", "red"];
}
export const getColors_total_avg = () => {
    return ["orange", "#ffaeb9"];
}
export const getColors_min_max = () => {
    return ["blue", "red"];
}
//border colors
export const getBorderColors_good_ok_bad = () => {
    return ["darkgreen", "darkorange", "darkred"];
}
export const getBorderColors_good_bad = () => {
    return ["darkgreen", "darkred"];
}
export const getBorderColors_total_avg = () => {
    return ["darkorange", "lightcoral"];
}
export const getBorderColors_min_max = () => {
    return ["darkblue", "darkred"];
}

//----------------------------------------
export const color = role => {
    if (role === "pro") {
        return ("rgb(25, 79, 227)")
    }
    return ("rgb(140, 23, 156)")
}

export const aiheColor = (role) => {
    if (role === "pro") {
        return ("rgb(79,129,189)")
    } return ("rgb(132, 16, 230)")
}
export const alaAiheColor = (role) => {
    if (role === "pro") {
        return ("rgb(219,229,241)")
    } return ("rgb(204, 186, 219)")
}

export const getTavat = () => {
    const tavat = ["Opiskellen", "Ruokaillen", "Liikkuen", "Pelaten"]
    return tavat
}

export const getProRoles = () => {
    const roles = ['pro', 'fmpro', 'kummi']
    return roles
}
//----------------------------------------
//use getAccesibleStyle instead
export const rowStyleclassName = (ehto) => {
    if (ehto) {
        return "suoritettu-row"
    } else {
        return "eisuoritettu-row "
    }
}
//use getAccesibleStyle instead
export const rowStyleclassName2 = (ehto) => {
    if (ehto) {
        return "secondarysuoritettu-row"
    } else {
        return "secondaryeisuoritettu-row "
    }
}
//use getAccesibleStyle instead
export const handleColors = (ehto) => {
    const colors = localStorage.getItem('colorscheme')
    if (colors === 'punaviher') {
        return rowStyleclassName2(ehto)
    } else {
        return rowStyleclassName(ehto)
    }
}

//----------------------------------------
export const countReturnedOccasions = (occasions) => {
    if (!occasions) {
        return 0
    }
    let count = 0
    occasions.forEach(o => {
        if (o.suoritettu) {
            count += 1
        }
    })
    return count
}
export const lasnaOloLista = (students, occasions) => {
    if (!students || !occasions || students.length === 0 || occasions.length === 0) {
        return []
    }
    try {
        // creating deepcopy of students and occasions before altering them
        const studentsToCount = JSON.parse(JSON.stringify(students))
        const occasionsToCount = JSON.parse(JSON.stringify(occasions)).filter(o => o.suoritettu === true)
        const paikallaMapping = {}
        studentsToCount.forEach(student => {
            const paikallaLista = []
            for (let i = 0; i < occasionsToCount.length; i++) {
                paikallaLista.push({ paikalla: false })
            }
            student.ohjauskerrat = paikallaLista
            paikallaMapping[student.id] = student
        });
        for (let index = 0; index < occasionsToCount.length; index++) {
            for (let j = 0; j < occasionsToCount[index].paikalla.length; j++) {
                const paikallaOlija = occasionsToCount[index].paikalla[j];
                const mappedStudent = paikallaMapping[paikallaOlija.id]
                if (mappedStudent) {
                    paikallaMapping[paikallaOlija.id].ohjauskerrat[index] = { paikalla: true }
                }
            }
        }
        const paikallaLista = Object.keys(paikallaMapping).map(key => paikallaMapping[key])
        return paikallaLista

    } catch (error) {
        console.log(error, 'functions lasnaOloLista')
        return []
    }
}

export const countParticipation = (student) => {
    let count = 0
    const ohjauskerrat = student?.ohjauskerrat
    if (ohjauskerrat && ohjauskerrat.length) {
        ohjauskerrat.forEach(el => {
            if (el.paikalla) {
                count++
            }
        });
    }
    return count
}

export const navbarPop = () => {
    const navbar = document.getElementById('baseNavBar')
    if (navbar) {
        navbar.style.top = '0px'
    }
}
export const throttle = (cb, delay) => {
    let last = 0
    return () => {
        const now = Date.now()
        if (now - last < delay) {
            return
        }
        last = now
        cb()
    }
}

let lastscroll = 0
export const handleScroll = () => {
    const startHeight = 300
    const navbar = document.getElementById('baseNavBar')
    let position = window.pageYOffset
    if (navbar && position <= startHeight) {
        navbar.style.top = '0px'
    } else if (navbar && position > startHeight) {
        if (position > lastscroll && position > startHeight) {
            navbar.style.top = -navbar.clientHeight + 'px'
        } else {
            navbar.style.top = '0px'
        }
    }
    lastscroll = window.pageYOffset
}


export const clearOccasionPersist = (occasion) => {
    const occID = occasion.otsikko + occasion.id
    sessionStorage.removeItem('muokkaus' + occID)
    sessionStorage.removeItem('osallistujat' + occID)
    sessionStorage.removeItem('kotiteht' + occID)
    sessionStorage.removeItem('toiveet' + occID)
    sessionStorage.removeItem('lisaAiheet' + occID)
    sessionStorage.removeItem('ohjauspaikka' + occID)
    sessionStorage.removeItem('ohjaustapa' + occID)
    sessionStorage.removeItem('aiheet' + occID)
    sessionStorage.removeItem('date' + occID)
    sessionStorage.removeItem('kesto' + occID)
}
export const clearOccasionModifications = (occasion) => {
    const occID = occasion.otsikko + occasion.id
    
    try{
        const aiheet_fromStorage = JSON.parse(sessionStorage.getItem("aiheet" + occID));
        sessionStorage.removeItem('aiheet' + occID)
        sessionStorage.removeItem('muokkaus' + occID)
        
        if(aiheet_fromStorage){
                        
            const mappedAiheet = occasion.alkuperainenKortti.aiheet;
            
            for(const topic of mappedAiheet){
                const topic_fromStorage = aiheet_fromStorage.find(it => it.id === topic.id);
                if(topic_fromStorage){
                    for(let task of topic.aiheet){
                        const task_fromStorage = topic_fromStorage.aiheet.find(it => it.id === task.id);

                        if(task_fromStorage){
                            
                            task.lapikayty = task_fromStorage ? task_fromStorage.lapikayty : false;
                        }
                    }
                }            
            }
            sessionStorage.setItem('aiheet' + occID, JSON.stringify(mappedAiheet));
        }
    }catch(error){
        sessionStorage.removeItem('aiheet' + occID)
        sessionStorage.removeItem('muokkaus' + occID)
    }
}

export const getPersistedOccasion = (occasion) => {
    if (!occasion) {
        return
    }
    try {
        const occID = occasion.otsikko + occasion.id
        const muokkausItem = sessionStorage.getItem('muokkaus' + occID)
        const osallistujatItem = sessionStorage.getItem('osallistujat' + occID)
        const aiheItem = sessionStorage.getItem('aiheet' + occID)
        const lisaAiheItem = sessionStorage.getItem('lisaAiheet' + occID)
        const ohjTapaItem = sessionStorage.getItem('ohjaustapa' + occID)
        const ohjPaikkaItem = sessionStorage.getItem('ohjauspaikka' + occID)
        const toiveItem = sessionStorage.getItem("toiveet" + occID)
        const kotitehtItem = sessionStorage.getItem('kotiteht' + occID)
        const dateItem = sessionStorage.getItem('date' + occID)
        const kestoItem = sessionStorage.getItem('kesto' + occID)

        // deepcopying
        const persistedOccasion = JSON.parse(JSON.stringify(occasion))

        if (muokkausItem) {
            persistedOccasion.muokkaus = muokkausItem
        }
        if (osallistujatItem) {
            persistedOccasion.paikalla = JSON.parse(osallistujatItem)
        }
        if (aiheItem) {
            persistedOccasion.aiheet = JSON.parse(aiheItem)
        }
        if (lisaAiheItem) {
            persistedOccasion.lisäAiheet = JSON.parse(lisaAiheItem)
        }
        if (ohjTapaItem) {
            persistedOccasion.ohjaustapa = ohjTapaItem
        }
        if (ohjPaikkaItem) {
            persistedOccasion.ohjauspaikka = ohjPaikkaItem
        }
        if (toiveItem) {
            persistedOccasion.toiveet = toiveItem
        }
        if (kotitehtItem) {
            persistedOccasion.kotitehtava = kotitehtItem
        }
        if (dateItem) {
            persistedOccasion.date = dateItem
        }
        if (kestoItem) {
            persistedOccasion.kesto = kestoItem
        }
        return persistedOccasion

    } catch (error) {
        console.log(error, 'function, getpersistedOccasion')
        return occasion
    }
}

export const findOccasionToAutosave = (userOccasions) => {
    const last = sessionStorage.getItem('lastOcc')
    const user = storage.loadUser()
    const userOK = getProRoles().includes(user?.role)
    if (userOK && last) {
        const occ = userOccasions?.find(o => o.id === last)
        if (!occ) {
            return null
        }
        const persisted = getPersistedOccasion(occ)
        const occasionToSave = { ...persisted, user: persisted?.user?.id }

        if (persisted && occasionToSave && persisted?.user?.id) {
            return occasionToSave
        } else {
            return null
        }
    }
}
export const minuuttikertyma = (occasions) => {
    if (!occasions) {
        return 0
    }
    let kertyma = 0
    occasions.forEach(occasion => {
        if (occasion?.suoritettu) {
            kertyma += occasion.kesto
        }
    })
    return kertyma
}
export const laskeKertyma = (occasions) => {
    if (!occasions) {
        return 0
    }
    let kertyma = 0
    occasions.forEach(occasion => {
        if (occasion?.suoritettu && occasion?.kesto) {
            kertyma += occasion.kesto
        }
    })
    return (kertyma / 60).toFixed(2)
}
export const laskeSisallytysKertyma = (occasions) => {
    if (!occasions) {
        return 0
    }
    let kertyma = 0
    occasions.forEach(occasion => {
        if (occasion?.suoritettu && occasion?.sisallytysKesto) {
            kertyma += occasion.sisallytysKesto
        }
    })
    return (kertyma / 60).toFixed(2)
}
export const calcFeedBack = (occasions) => {
    if (!occasions) {
        return {
            ok: 0,
            good: 0,
            needsimproving: 0,
            total: 0
        }
    }
    let ok = 0
    let good = 0
    let needsimproving = 0
    occasions.forEach(o => {
        ok += o.palaute.ok
        good += o.palaute.good
        needsimproving += o.palaute.needsimproving
    });
    const item = {
        ok: ok,
        good: good,
        needsimproving: needsimproving,
        total: ok + good + needsimproving
    }
    return item
}
export const getTokenExpTime = (token) => {
    try {
        const decoded = jwt.decode(token)
        const now = Math.floor(Date.now() / 1000)
        const exp = decoded?.exp
        if (exp && exp > now) {
            const timeLeft = exp - now
            return timeLeft
        } else {
            return 0
        }
    } catch (error) {
        return 0
    }
}
//@Remove this?
//I don't think this used used anywhere. H Peteri 2022
export const groupsData = (groups) => {
    const data = Object.create(null)
    for (let index = 0; index < groups.length; index++) {
        const element = groups[index];
        if (!data[element.science]) {
            data[element.science] = Object.create(null)
            data[element.science].science = element.science
            data[element.science].ryhmia = 0
            data[element.science].oppilaatYht = 0
            data[element.science].needsimproving = 0
            data[element.science].ok = 0
            data[element.science].good = 0
            data[element.science].palautteet = 0
            data[element.science].pidetytTilaisuudet = 0
            data[element.science].minuuttikertyma = 0
        }
        data[element.science].oppilaatYht += element.students.length
        data[element.science].ryhmia += 1
        const feedb = calcFeedBack(element?.occasions)
        data[element.science].needsimproving += feedb.needsimproving
        data[element.science].ok += feedb.ok
        data[element.science].good += feedb.good
        data[element.science].palautteet += (feedb.total)
        const pidetyt = countReturnedOccasions(element?.occasions)
        data[element.science].pidetytTilaisuudet += pidetyt
        const kertyma = minuuttikertyma(element?.occasions)
        data[element.science].minuuttikertyma += kertyma
    }
    return Object.values(data)
}
export const wordArrTranslate = (translator, words) => {
    const translatedWords = []
    words.forEach(e => {
        const word = translator[e]
        if (word) {
            translatedWords.push(word)
        } else {
            translatedWords.push(e) //no translation found, put it as is
        }
    });
    return translatedWords
}
export const sortByDate = (announcements, limit) => {
    if (announcements) {
        const sorted = announcements.sort((a, b) => parseISO(b.date) - parseISO(a.date))
        return limit ? sorted.splice(0, limit) : sorted
    }
    return []
}
export const getTranslationTable = async () => {
    const user = storage.loadUser();
    return await translator2(user? user.language : "fi");
}
export const getUserLocale = () => {
    const user = storage.loadUser();
    if(user?.language === "en"){
        return enGB;
    }
    return fi;
}
export const translateWord = (translationTable, word) => {
    const translated = translationTable[word];
    return translated ? translated : word;
}
