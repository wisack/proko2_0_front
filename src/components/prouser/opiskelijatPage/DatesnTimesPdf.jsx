import React from 'react';
import { laskeKertyma, laskeSisallytysKertyma} from '../../../utils/functions'
import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';
import { format, addMinutes, parseISO, max } from 'date-fns'
import { v4 as uuidv4 } from 'uuid'

const DatesnTimesPdf = ({ occasions, trans, user, students, tutkinto, koulutusDuration, suunnitelmaDuration, suunnitelma, role, toteutuneetKoulutukset, maxKoulutusHours, maxSuunnitelmaHours, maxTuutorointiHours, koulutuksetToggle }) => {
    
    const kertyma = laskeKertyma(occasions)
    const sisallytys = laskeSisallytysKertyma(occasions)
    const yhteensa = (Number(kertyma) + Number(sisallytys))
    const alkuPerainenKoulutusTunneiksi = Number(koulutusDuration)
    const alkuPerainenSuunnitelmaTunneiksi = (Number(suunnitelmaDuration) / 60).toFixed(2)

    const koulutusTunneiksi = () => {
       let hyvaksyttyKoulutus = alkuPerainenKoulutusTunneiksi
       if (hyvaksyttyKoulutus > maxKoulutusHours) hyvaksyttyKoulutus = maxKoulutusHours;
       return hyvaksyttyKoulutus;
    }
    const suunnitelmaTunneiksi = () => {
        let hyvaksyttySuunnitelma = alkuPerainenSuunnitelmaTunneiksi
        if (hyvaksyttySuunnitelma > maxSuunnitelmaHours) hyvaksyttySuunnitelma = maxSuunnitelmaHours;
        return hyvaksyttySuunnitelma;
    }
    const tuutoroinnitTunneiksi = () => {
        let hyvaksyttyTuutoroinnit = yhteensa
        if (hyvaksyttyTuutoroinnit > maxTuutorointiHours) hyvaksyttyTuutoroinnit = maxTuutorointiHours;
        return hyvaksyttyTuutoroinnit;
    }

    const hyvaksytyt = Number(koulutusTunneiksi()) + Number(suunnitelmaTunneiksi()) + Number(tuutoroinnitTunneiksi());
    const maxHyvaksytyt = Number(maxKoulutusHours) + Number(maxSuunnitelmaHours) + Number(maxTuutorointiHours);
    
    const styles = StyleSheet.create({
        page: {
            backgroundColor: "rgb(211,211,211)",
            padding: 5,
        },
        headers: {
            fontSize: 12,
            marginBottom: 20
        },
        itemContainer: {
            display: "flex",
            flexDirection: 'row',
            justifyContent: "space-between",
            flexWrap: "wrap",
        },
        textContainer: {
            display: "flex",
            flexDirection: 'row',
            justifyContent: "space-between",
        },
        textContainer2: {
            display: "flex",
            flexDirection: 'row',
            justifyContent: "flex-start",
            textAlign: "left",
            width: "100%"
        },
        item: {
            marginTop: 5,
            marginLeft: 5,
            marginRight: 5,
            padding: 5,
            width: "100%",
            fontSize: 8,
            backgroundColor: "rgb(235,235,235)"

        },
        eisuoritettuItem: {
            marginTop: 10,
            marginRight: 10,
            padding: 15,
            width: "46%",
            fontSize: 8,
            backgroundColor: "rgb(152,220,192)",
        },
        itemText: {
            fontSize: 10,
            width: "30%",
            
        },
        itemInfo: {
            fontSize: 9,
            width: "30%",
            marginTop: 5
        },
        itemInfo2: {
            fontSize: 9,
            width: "100%",
            marginTop: 5
        },
        itemInfo3: {
            fontSize: 9,
            width: "30%",
            marginTop: 5,
            fontWeight: "bold"
        },
        itemHeader: {
            fontWeight: "bold",
            marginBottom: 11
        }
        
    });

    const Item = ({ occasion }) => {
        const date = parseISO(occasion.date)
        const pvm = format(date, 'dd/MM')
        const alku = format(date, 'HH:mm')
        const laskutetaanSisallytetaan = occasion.kesto+occasion.sisallytysKesto
        const loppu = format(addMinutes(date, laskutetaanSisallytetaan), 'HH:mm')
        const suoritetut_aiheet = occasion.suoritetutAiheet.length
        const aiheet = occasion.aiheet.map(a => a.aiheet)
        const aiheita = aiheet.flat().map(c => c.aihe)
        const filtering = aiheet.flat().filter((item,index) => item.lapikayty).map((item,index) => item.aihe)
        const filteringToShow = filtering.join('\n-')

        const conditionalHoursRender = () => {
            if (occasion?.kesto !== 0) {
                if (occasion?.sisallytysKesto !== 0) {
                    return (<View><Text style={styles.itemInfo}>{trans['hoursKesto']} <u>{(occasion?.kesto / 60).toFixed(2)}</u>{" "} h</Text>
                    <Text style={styles.itemInfo}>{'\n'}{trans['hoursSisallytysKesto']} <u>{(occasion?.sisallytysKesto / 60).toFixed(2)}</u>{" "} h</Text></View>)
                } else {
                    return (<Text style={styles.itemInfo}>{trans['hoursKesto']} <u>{(occasion?.kesto / 60).toFixed(2)}</u>{" "} h</Text>)
                }
        }   return (<Text style={styles.itemInfo}>{trans['hoursSisallytysKesto']} <u>{(occasion?.sisallytysKesto / 60).toFixed(2)}</u>{" "} h</Text>)
        }
        
        return (
                <View style={styles.item} wrap={false}>
                    <Text style={styles.itemHeader} >{occasion.otsikko}</Text>
                    <View style={styles.textContainer} wrap={false}>
                        <Text style={styles.itemText}>{trans['aiheitaKasitelty']}</Text>
                        <Text style={styles.itemText}>{trans['pvmppkk']}</Text>
                        <Text style={styles.itemText}>{trans['klo']}</Text>
                        <Text style={styles.itemText}>{trans['tunnit']}</Text>
                        <Text style={styles.itemText}>{trans['Lasnaolo']}</Text>
                    </View>
                    <View style={styles.textContainer} wrap={false}>
                        <Text style={styles.itemInfo}>{suoritetut_aiheet} / {aiheita.length}</Text>
                        <Text style={styles.itemInfo}>{pvm}</Text>
                        <Text style={styles.itemInfo}>{alku} - {loppu}</Text>
                        <Text style={styles.itemInfo}>{conditionalHoursRender()}</Text>
                        <Text style={styles.itemInfo}>{occasion.paikalla.length} / {students} </Text>

                    </View>                    
                    <View style={styles.textContainer} wrap={false}>
                        <Text key={uuidv4()} style={styles.itemInfo2}>-{filteringToShow}</Text>
                    </View>
                </View>
        )
    }
    
    const Tapahtuma = ({toteutuneet}) => {
        const koulutusKertaAika = (toteutuneet.actualizedBilling / 60).toFixed(2)
        const koulutusKerta = toteutuneet.tapahtuma
        const maxAika = toteutuneet.laskutus

        return (
        <View style={styles.item} wrap={false}>
            <Text style={styles.itemHeader} >{koulutusKerta}</Text>
                <View style={styles.textContainer} wrap={false}>
                    
                    <Text style={styles.itemText}>{trans['ToteutunutKesto']}</Text>
                    <Text style={styles.itemText}>{trans['KoulutuksenMaksimikesto']}</Text>
                </View>
                
                <View style={styles.textContainer} wrap={false}>
                    
                    <Text style={styles.itemInfo}>{koulutusKertaAika} {" "}h</Text>
                    <Text style={styles.itemInfo}>{maxAika} {" "}h</Text>
                </View>
        </View>
        )
    }

    return (
        <Document>
            <Page size="A4" style={styles.page} wrap={false}>
            <View style={styles.headers}>
                <Text>{trans['Tiedekunta']}: {trans['tiedekuntaTietoSahko']}</Text>
                <Text>{trans['tutkintoOhjelma']}: {tutkinto}</Text>
                <Text>{trans['ohjaajannimi']}: {user} </Text>
                <Text> </Text>
                <Text>{trans['kertymaLaskutus']}: {kertyma} {" "}h</Text>
                <Text>{trans['kertymaSisallytys']}: {sisallytys} {" "}h</Text>
                {koulutuksetToggle && (
                <>
                <Text>{trans['Ohjauskerrat']}: {yhteensa} h / {maxTuutorointiHours} h</Text>
                <Text>{trans['Koulutukset']}: {alkuPerainenKoulutusTunneiksi} h / {maxKoulutusHours} h </Text>
                <Text>{trans['Suunnitelmat']}: {alkuPerainenSuunnitelmaTunneiksi} h / {maxSuunnitelmaHours} h</Text>
                <Text>{trans['Yhteensa']}: {hyvaksytyt} h / {maxHyvaksytyt} h</Text> 
                </>
                )}
                
                {!koulutuksetToggle && ( <> 
                <Text>{trans['Ohjauskerrat']}: {yhteensa} h / {maxTuutorointiHours} h</Text>
                </>)}
                
            </View>
            <View style={styles.itemContainer}>
                {occasions.map(o => <Item key={uuidv4()} occasion={o}>{ }</Item>)}
                
            </View>
            {koulutuksetToggle && (
                <>
                    <Text> </Text>
                    <Text>{trans['Koulutukset']}</Text>
                    <Text> </Text>
                </>
            )}
                <View style={styles.itemContainer}>
                    {koulutuksetToggle && toteutuneetKoulutukset.map(e => <Tapahtuma key={uuidv4()} toteutuneet={e}></Tapahtuma>)}
                </View>
            <>
                <Text> </Text>
                <Text>{koulutuksetToggle ? trans['Suunnitelmapäiväkirja'] : ''}</Text>
                <Text> </Text>
                <View style={styles.headers}>
                    <Text>{koulutuksetToggle && suunnitelma}</Text>
                </View>
            </>
        </Page>
    </Document>)
}

export default DatesnTimesPdf
