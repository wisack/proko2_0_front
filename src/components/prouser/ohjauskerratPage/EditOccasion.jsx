import React, { useEffect, useState } from 'react'
import { Container, Button } from 'react-bootstrap'
import { registerLocale } from 'react-datepicker'
import { useHistory } from 'react-router-dom'
import fi from 'date-fns/locale/fi'
import parseISO from 'date-fns/parseISO'
import OccasionHeader from '../../subcomponents/OccasionHeader'
import OccasionEditor from '../../subcomponents/OccasionEditor'
import { getPersistedOccasion, navbarPop } from '../../../utils/functions'
registerLocale('fi', fi)

const EditOccasion = ({ occasion, updateCard, trans, textFieldSizes, user }) => {
    const history = useHistory()
    const [inputFields, setInputFields] = useState([])
    const [startDate, setStartDate] = useState(parseISO(occasion.date))
    const [ohjaustapa, setOhjaustapa] = useState("")
    const [ohjauspaikka, setOhjauspaikka] = useState("")
    const [muokattu, setMuokattu] = useState(occasion.muokattu)
    const [ohjausMuokkaus, setOhjausMuokkaus] = useState("")
    const [thisOccasion, setThisOccasion] = useState(occasion)
    const punaviher = localStorage.getItem('colorscheme') === 'punaviher' ? true : false
    

    useEffect(() => {
        navbarPop()
        const persistedOccasion = getPersistedOccasion(occasion)
        setInputFields(persistedOccasion.aiheet)
        setOhjaustapa(persistedOccasion.ohjaustapa)
        setOhjauspaikka(persistedOccasion.ohjauspaikka)
        setOhjausMuokkaus(persistedOccasion.muokkaus)
        setThisOccasion(persistedOccasion)
        setStartDate(parseISO(persistedOccasion.date))
        sessionStorage.setItem('lastOcc', occasion.id) //for autosave
    }, [occasion])
    
    const muokkausHandler = (value) => {
        sessionStorage.setItem('muokkaus' + occasion.otsikko + occasion.id, value)
        setOhjausMuokkaus(value)
        setMuokattu(true)
    }

    const palautaKortti = () => {
        let isMuokattu = occasion.muokattu || ohjausMuokkaus?.length !== 0;
            
        if(!muokattu){
            try{
                if(inputFields.length !== occasion.alkuperainenKortti.aiheet.length){
                    isMuokattu = true
                }else{
                    for(let i = 0; i < inputFields.length; i++){
                        if(inputFields[i].alaotsikko !== occasion.alkuperainenKortti.aiheet[i].alaotsikko){
                            isMuokattu = true
                            break
                        }
                        if(inputFields[i].aiheet.length !== occasion.alkuperainenKortti.aiheet[i].aiheet.length){
                            isMuokattu = true
                            break;
                        }
                        
                        for(let j = 0; j < inputFields[i].aiheet.length; j++){
                            if(inputFields[i].aiheet[j].aihe !==
                               occasion.alkuperainenKortti.aiheet[i].aiheet[j].aihe){
                                isMuokattu = true
                                break;
                            }
                            
                            if(inputFields[i].aiheet[j].ohje !==
                               occasion.alkuperainenKortti.aiheet[i].aiheet[j].ohje){
                                isMuokattu = true
                                break;
                            }
                        }
                        
                    }
                    
                }

            }catch(error){
                console.log(error)
            }
        }        
        const palautettavaKortti = {
            ...thisOccasion,
            aiheet: inputFields,
            date: startDate,
            ohjauspaikka: ohjauspaikka,
            ohjaustapa: ohjaustapa,
            //if muokkaus has text then card will show to superuser as edited
            //muokattu: ohjausMuokkaus === "" ? false : true,
            muokattu: isMuokattu,
            muokkaus: ohjausMuokkaus === "" ? "" : ohjausMuokkaus,
            user: occasion.user.id
        }
        updateCard(palautettavaKortti, true)
        sessionStorage.removeItem('aiheet' + thisOccasion.otsikko + thisOccasion.id)
        sessionStorage.removeItem('muokkaus' + thisOccasion.otsikko + thisOccasion.id)
        sessionStorage.removeItem('date' + thisOccasion.otsikko + thisOccasion.id)
        history.push(`/ohjauskerrat`)
        navbarPop()
    }
    const handleCancel = () => {
        sessionStorage.removeItem('aiheet' + thisOccasion.otsikko + thisOccasion.id)
        setInputFields(occasion.aiheet)
        history.push('/')
    }

    return (
        <div className="rootDiv">
            <form form-control="true">
                <Container className="supergroups-container">
                    <OccasionHeader ohjauspaikka={ohjauspaikka} ohjaustapa={ohjaustapa} occasion={thisOccasion} setOhjauspaikka={setOhjauspaikka} setOhjaustapa={setOhjaustapa} startDate={startDate} setStartDate={setStartDate} trans={trans} user={user}></OccasionHeader>
                    <OccasionEditor inputFields={inputFields} setInputFields={setInputFields} trans={trans} textFieldSizes={textFieldSizes} occasion={thisOccasion}></OccasionEditor>

                    <b>{trans['mitamuokkasit']}</b>
                    <div className="textAreaCounter">{ohjausMuokkaus.length} / {textFieldSizes.largeTextfield}</div>
                    <textarea
                        style={{ width: "100%", height: 120 }}
                        placeholder={trans['palautePlaceholder']}
                        defaultValue={ohjausMuokkaus}
                        maxLength={textFieldSizes.largeTextfield}
                        onChange={({ target }) => muokkausHandler(target.value)} >

                    </textarea>

                    <div className="text-center" style={{ marginTop: 20 }}>
                        <Button onClick={() => palautaKortti()} style={{ justifyContent: 'center', maxWidth: 400, minWidth: 250, alignItems: 'center' }} variant="primary" size="lg">{trans['Tallenna']}</Button>
                        <div className="cancel-button">
                            <Button variant={punaviher ? "secondary" : "danger"} onClick={() => handleCancel()}>{trans['Peruuta']}</Button>
                        </div>
                    </div>
                </Container>
            </form>
        </div>
    )
}

export default EditOccasion
