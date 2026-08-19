import React, { useState, useEffect } from 'react'
import { Table, Button, Form, Row, Col, Card, Badge, Accordion } from 'react-bootstrap'
import adminService from '../../services/admin'
import OccasionEditor from '../subcomponents/OccasionEditor'
import { IoMdAdd, IoMdSave, IoMdTrash, IoMdCreate, IoMdCopy } from "react-icons/io"
import { confirmAlert } from 'react-confirm-alert'
import 'react-confirm-alert/src/react-confirm-alert.css'

const KonfigCards = ({ trans, textFieldSizes }) => {
    const [cardSets, setCardSets] = useState([])
    const [selectedSet, setSelectedSet] = useState(null)
    const [editingCard, setEditingCard] = useState(null)
    const [newYear, setNewYear] = useState(new Date().getFullYear())
    const [newRole, setNewRole] = useState('pro')

    useEffect(() => {
        fetchCardSets()
    }, [])

    const fetchCardSets = async () => {
        try {
            const data = await adminService.getCards()
            const validData = Array.isArray(data) ? data : []
            setCardSets(validData)
            if (validData.length > 0 && !selectedSet) {
                setSelectedSet(validData[0])
            }
        } catch (error) {
            console.error('Failed to fetch card sets:', error)
        }
    }

    const handleCreateSet = async () => {
        const yearNumber = parseInt(newYear, 10)
        if (!yearNumber || isNaN(yearNumber)) {
            alert('Syötä kelvollinen vuosi')
            return
        }

        const existingSet = cardSets.find(s => Number(s.vuosi) === yearNumber && s.expected_role === newRole)
        if (existingSet) {
            alert(`Korttisetti vuodelle ${yearNumber} ja roolille '${newRole}' on jo olemassa.`)
            setSelectedSet(existingSet)
            return
        }

        try {
            const newSet = await adminService.createCardSet({ vuosi: yearNumber, expected_role: newRole })
            const formattedSet = { ...newSet, card_ids: newSet.card_ids || [] }
            const updatedSets = cardSets.concat(formattedSet)
            setCardSets(updatedSets)
            setSelectedSet(formattedSet)
            alert('Uusi korttisetti luotu')
        } catch (error) {
            console.error('Failed to create card set:', error)
            alert('Korttisetin luonti epäonnistui')
        }
    }

    const handleAddCard = async () => {
        if (!selectedSet) return
        const emptyCard = {
            vuosi: Number(selectedSet.vuosi),
            otsikko: 'Uusi ohjauskerta',
            aiheet: [
                {
                    alaotsikko: '',
                    aiheet: [
                        { aihe: '', ohje: '', temp_id: `${new Date().getTime()}` }
                    ]
                }
            ],
            cardSetId: selectedSet.id
        }
        try {
            const savedCard = await adminService.createCard(emptyCard)
            const currentCards = (selectedSet.card_ids || []).filter(Boolean)
            const updatedSet = { ...selectedSet, card_ids: currentCards.concat(savedCard) }
            setSelectedSet(updatedSet)
            setCardSets(cardSets.map(s => s.id === updatedSet.id ? updatedSet : s))
            setEditingCard(savedCard)
        } catch (error) {
            console.error('Failed to add card:', error)
        }
    }

    const handleUpdateCard = async () => {
        if (!editingCard) return
        try {
            const updated = await adminService.updateCard(editingCard)
            const currentCards = (selectedSet.card_ids || []).filter(Boolean)
            const updatedSet = { ...selectedSet, card_ids: currentCards.map(c => c.id === updated.id ? updated : c) }
            setSelectedSet(updatedSet)
            setCardSets(cardSets.map(s => s.id === updatedSet.id ? updatedSet : s))
            setEditingCard(null)
            alert('Kortti tallennettu')
        } catch (error) {
            console.error('Failed to update card:', error)
            alert('Tallennus epäonnistui')
        }
    }

    const handleDeleteCard = (cardId) => {
        confirmAlert({
            title: 'Poista kortti',
            message: 'Haluatko varmasti poistaa tämän oletuskortin?',
            buttons: [
                {
                    label: 'Kyllä',
                    onClick: async () => {
                        try {
                            await adminService.deleteCard(cardId)
                            const currentCards = (selectedSet.card_ids || []).filter(Boolean)
                            const updatedSet = { ...selectedSet, card_ids: currentCards.filter(c => c.id !== cardId) }
                            setSelectedSet(updatedSet)
                            setCardSets(cardSets.map(s => s.id === updatedSet.id ? updatedSet : s))
                            if (editingCard?.id === cardId) setEditingCard(null)
                        } catch (error) {
                            console.error('Failed to delete card:', error)
                        }
                    }
                },
                { label: 'Ei' }
            ]
        })
    }

    const cleanAiheetForCopy = (aiheet) => {
        if (!Array.isArray(aiheet)) return []
        return aiheet.map(topic => ({
            alaotsikko: topic.alaotsikko || '',
            aiheet: Array.isArray(topic.aiheet) ? topic.aiheet.map(task => ({
                aihe: task.aihe || '',
                ohje: task.ohje || ''
            })) : []
        }))
    }

    const handleCopyCard = async (cardToCopy) => {
        if (!selectedSet) return
        try {
            const cleanedAiheet = cleanAiheetForCopy(cardToCopy.aiheet)
            const newCardData = {
                vuosi: Number(selectedSet.vuosi),
                otsikko: cardToCopy.otsikko || 'Kopioitu ohjauskerta',
                aiheet: cleanedAiheet,
                cardSetId: selectedSet.id
            }

            const savedCard = await adminService.createCard(newCardData)
            const currentCards = (selectedSet.card_ids || []).filter(Boolean)
            const updatedSet = { ...selectedSet, card_ids: currentCards.concat(savedCard) }
            setSelectedSet(updatedSet)
            setCardSets(cardSets.map(s => s.id === updatedSet.id ? updatedSet : s))
            alert(`Kortti "${cardToCopy.otsikko}" kopioitu vuodelle ${selectedSet.vuosi}`)
        } catch (error) {
            console.error('Failed to copy card:', error)
            alert('Kortin kopiointi epäonnistui')
        }
    }

    const handleCopyAllCards = async (cardsToCopy, previousYear) => {
        if (!selectedSet || !cardsToCopy || cardsToCopy.length === 0) return
        if (!window.confirm(`Haluatko varmasti kopioida kaikki (${cardsToCopy.length}) korttia vuodelta ${previousYear} vuodelle ${selectedSet.vuosi}?`)) {
            return
        }

        try {
            const currentCards = (selectedSet.card_ids || []).filter(Boolean)
            const newlyCopied = []

            for (const cardToCopy of cardsToCopy) {
                const cleanedAiheet = cleanAiheetForCopy(cardToCopy.aiheet)
                const newCardData = {
                    vuosi: Number(selectedSet.vuosi),
                    otsikko: cardToCopy.otsikko || 'Kopioitu ohjauskerta',
                    aiheet: cleanedAiheet,
                    cardSetId: selectedSet.id
                }

                const savedCard = await adminService.createCard(newCardData)
                newlyCopied.push(savedCard)
            }

            const updatedSet = { ...selectedSet, card_ids: currentCards.concat(newlyCopied) }
            setSelectedSet(updatedSet)
            setCardSets(cardSets.map(s => s.id === updatedSet.id ? updatedSet : s))
            alert(`Kaikki ${newlyCopied.length} korttia kopioitu vuodelle ${selectedSet.vuosi}`)
        } catch (error) {
            console.error('Failed to copy all cards:', error)
            alert('Korttien kopiointi epäonnistui')
        }
    }

    const setInputFields = (aiheet) => {
        if (editingCard) {
            setEditingCard({ ...editingCard, aiheet })
        }
    }

    const currentYear = selectedSet ? Number(selectedSet.vuosi) : null
    const previousYear = currentYear ? currentYear - 1 : null
    const previousYearSet = selectedSet ? cardSets.find(s => Number(s.vuosi) === previousYear && s.expected_role === selectedSet.expected_role) : null
    const previousYearCards = previousYearSet ? (previousYearSet.card_ids || []).filter(Boolean) : []
    const selectedCards = selectedSet ? (selectedSet.card_ids || []).filter(Boolean) : []

    return (
        <div className="mt-4">
            <h4>Oletusohjauskortit</h4>
            <p>Tällä sivulla voit hallita eri vuosien ja roolien oletusohjauskortteja.</p>

            <Card className="mb-4">
                <Card.Body>
                    <Row className="align-items-end">
                        <Col md={5}>
                            <Form.Group>
                                <Form.Label>Valitse korttisetti (Vuosi - Rooli)</Form.Label>
                                <Form.Control 
                                    as="select" 
                                    value={selectedSet?.id || ''} 
                                    onChange={(e) => {
                                        const found = cardSets.find(s => s.id === e.target.value)
                                        setSelectedSet(found || null)
                                        setEditingCard(null)
                                    }}
                                >
                                    {cardSets.map(set => (
                                        <option key={set.id} value={set.id}>
                                            {set.vuosi} - {set.expected_role === 'pro' ? 'tuutori' : set.expected_role === 'kummi' ? 'kv-tuutori' : set.expected_role}
                                        </option>
                                    ))}
                                </Form.Control>
                            </Form.Group>
                        </Col>
                        <Col md={7}>
                            <div className="p-2 border rounded">
                                <h6>Luo uusi setti</h6>
                                <Row>
                                    <Col md={4}>
                                        <Form.Control 
                                            type="number" 
                                            value={newYear} 
                                            onChange={(e) => setNewYear(e.target.value)} 
                                            placeholder="Vuosi" 
                                        />
                                    </Col>
                                    <Col md={5}>
                                        <Form.Control as="select" value={newRole} onChange={(e) => setNewRole(e.target.value)}>
                                            <option value="pro">tuutori</option>
                                            <option value="kummi">kv-tuutori</option>
                                        </Form.Control>
                                    </Col>
                                    <Col md={3}>
                                        <Button variant="primary" className="w-100" onClick={handleCreateSet}>Luo</Button>
                                    </Col>
                                </Row>
                            </div>
                        </Col>
                    </Row>
                </Card.Body>
            </Card>

            {selectedSet && (
                <div>
                    <Card className="mb-4">
                        <Card.Header className="d-flex justify-content-between align-items-center bg-light">
                            <h5 className="mb-0">
                                Kortit ({selectedSet.vuosi} - {selectedSet.expected_role === 'pro' ? 'tuutori' : selectedSet.expected_role === 'kummi' ? 'kv-tuutori' : selectedSet.expected_role})
                            </h5>
                            <Button variant="success" onClick={handleAddCard}><IoMdAdd /> Lisää uusi kortti</Button>
                        </Card.Header>
                        <Card.Body className="p-0">
                            {selectedCards.length === 0 ? (
                                <div className="p-3 text-muted">Tässä korttisetissä ei ole vielä yhtään korttia. Voit lisäillä kortteja tai kopioida niitä edelliseltä vuodelta.</div>
                            ) : (
                                <Table bordered hover className="mb-0">
                                    <thead>
                                        <tr>
                                            <th>Otsikko</th>
                                            <th>Aiheita</th>
                                            <th>Toiminnot</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {selectedCards.map(card => (
                                            <tr key={card.id}>
                                                <td>{card.otsikko}</td>
                                                <td>{(card.aiheet || []).length} kpl</td>
                                                <td>
                                                    <Button variant="primary" size="sm" className="me-2" onClick={() => setEditingCard(card)}>
                                                        <IoMdCreate /> Muokkaa
                                                    </Button>
                                                    <Button variant="danger" size="sm" onClick={() => handleDeleteCard(card.id)}>
                                                        <IoMdTrash /> Poista
                                                    </Button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </Table>
                            )}
                        </Card.Body>
                    </Card>

                                {editingCard && (
                <Card className="mt-4 border-primary">
                    <Card.Header className="bg-primary text-white d-flex justify-content-between align-items-center">
                        <span>Muokataan korttia: {editingCard.otsikko}</span>
                        <Button variant="light" size="sm" onClick={() => setEditingCard(null)}>Sulje</Button>
                    </Card.Header>
                    <Card.Body>
                        <Form.Group className="mb-3">
                            <Form.Label>Kortin otsikko</Form.Label>
                            <Form.Control 
                                type="text" 
                                value={editingCard.otsikko || ''} 
                                onChange={(e) => setEditingCard({...editingCard, otsikko: e.target.value})}
                            />
                        </Form.Group>
                        
                        <OccasionEditor 
                            inputFields={editingCard.aiheet || []} 
                            setInputFields={setInputFields} 
                            trans={trans || {}} 
                            textFieldSizes={textFieldSizes || { maxTopicCount: 10, smallTextfield: 200, mediumTextfield: 500, headers: 100 }}
                            occasion={editingCard}
                        />
                        
                        <div className="mt-3 d-flex justify-content-end">
                            <Button variant="secondary" className="me-2" onClick={() => setEditingCard(null)}>Peruuta</Button>
                            <Button variant="success" onClick={handleUpdateCard}><IoMdSave /> Tallenna muutokset</Button>
                        </div>
                    </Card.Body>
                </Card>
            )}
        

                    {/* COPY FROM LAST YEAR SECTION */}
                    <Card className="mb-4 border-info">
                        <Card.Header className="bg-info text-white d-flex justify-content-between align-items-center">
                            <h5 className="mb-0">
                                <IoMdCopy className="me-2" />
                                Kopioi kortteja edelliseltä vuodelta ({previousYear})
                            </h5>
                            {previousYearCards.length > 0 && (
                                <Button 
                                    variant="light" 
                                    size="sm" 
                                    onClick={() => handleCopyAllCards(previousYearCards, previousYear)}
                                >
                                    <IoMdCopy className="me-1" /> Kopioi kaikki kortit ({previousYearCards.length})
                                </Button>
                            )}
                        </Card.Header>
                        <Card.Body className="p-0">
                            {!previousYearSet ? (
                                <div className="p-3 text-muted">
                                    Edelliselle vuodelle ({previousYear}) ei ole luotu korttisettiä roolille "{selectedSet.expected_role === 'pro' ? 'tuutori' : 'kv-tuutori'}".
                                </div>
                            ) : previousYearCards.length === 0 ? (
                                <div className="p-3 text-muted">
                                    Edellisen vuoden ({previousYear}) korttisetti ei sisällä yhtään korttia.
                                </div>
                            ) : (
                                <Table bordered hover className="mb-0">
                                    <thead>
                                        <tr>
                                            <th>Edellisen vuoden kortin otsikko ({previousYear})</th>
                                            <th>Aiheita</th>
                                            <th>Toiminnot</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {previousYearCards.map(card => (
                                            <tr key={card.id}>
                                                <td>{card.otsikko}</td>
                                                <td>{(card.aiheet || []).length} kpl</td>
                                                <td>
                                                    <Button 
                                                        variant="outline-primary" 
                                                        size="sm" 
                                                        onClick={() => handleCopyCard(card)}
                                                    >
                                                        <IoMdCopy className="me-1" /> Kopioi vuodelle {selectedSet.vuosi}
                                                    </Button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </Table>
                            )}
                        </Card.Body>
                    </Card>
                </div>
            )}
            </div>

    )
}

export default KonfigCards
