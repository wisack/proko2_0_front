import React, { useState, Fragment } from 'react'
import { useHistory } from 'react-router-dom'
import { Container, Button, Row, CardDeck, Modal } from 'react-bootstrap'
import 'react-circular-progressbar/dist/styles.css'
import { IoMdAddCircle, IoMdCloudDone } from "react-icons/io"
import { parseISO } from 'date-fns'
import CircularProgressBar from '../../subcomponents/CircularProgressBar'
import Ohjauskerta from '../../subcomponents/Ohjauskerta'

const Occasions = ({ group, createCard, removeCard, role, occasions, trans, user }) => {
    const [show, setShow] = useState(false)
    const punaviher = localStorage.getItem('colorscheme') === 'punaviher' ? true : false
    
    const availableCards = group.availableCards ? group.availableCards : []
    //----------------------------------------
    //----------------------------------------
    
    const history = useHistory()
    const createDefaultCard = card => {
        const newCard = {
            card_id: card.id,
        }
        createCard(newCard)
        setShow(false)
    }
    
    if (!occasions) {
        return null
    }
    const isCardAlreadyInOccasions = (card) => {
        return group.occasions.find((it => it.alkuperainenKortti?.id === card.id.toString())) !== undefined;
    }
    return (
        <div className="rootDiv">
            <Container >
                <Modal show={show} onHide={() => setShow(false)}>
                    <Modal.Header closeButton>
                        <Modal.Title>{trans['valmiitakortteja']}</Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                        {
                            availableCards.map((card, index) => (
                                <Row key={card.otsikko} style={{ padding: "5px 10px" }}>
                                    <Button disabled={isCardAlreadyInOccasions(card)} onClick={() => createDefaultCard(card)} style={{ width: "100%" }}>{card.otsikko}</Button>
                                </Row>
                            ))
                        }                        
                    </Modal.Body>
                    <Modal.Footer style={{ justifyContent: "center" }}>
                        <Button variant="secondary" onClick={() => setShow(!show)}>{trans['Peruuta']}</Button>
                    </Modal.Footer>
                </Modal>
                <Row className="settingsProgress justify-content-center">
                    <CircularProgressBar trans={trans} occasions={occasions} styleInfo={'bigicons'} user={user}></CircularProgressBar>
                </Row>
                <div className="text-center" style={{ marginTop: 20 }}>
                    <Button className="buttonpadding" variant={punaviher ? "secondary" : "success"} onClick={() => { history.push('./uusikortti') }}><IoMdAddCircle /> {trans['luouusikortti']}</Button>
                    <Button className="buttonpadding" style={{ backgroundColor: "rgb(200, 100, 50)", border: 0 }} onClick={() => setShow(!show)}><IoMdCloudDone /> {trans['tuovalmiskortti']}</Button>
                </div>
                <CardDeck >
                    {occasions.sort(function (o1, o2) { return (parseISO(o1.date) - parseISO(o2.date)) }).sort(function (o1, o2) { return o2.suoritettu - o1.suoritettu }).map(occasion =>
                        <Fragment key={`${occasion.id}`}>
                            <Ohjauskerta occasion={occasion} group={group} removeCard={removeCard} trans={trans} />
                        </Fragment>
                    )}
                </CardDeck>
            </Container>
        </div>
    )
}

export default Occasions
