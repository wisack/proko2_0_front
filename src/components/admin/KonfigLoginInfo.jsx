import React, { useState, useEffect } from 'react'
import { Container, Form, Button, Alert } from 'react-bootstrap'
import { getTroubleshootingMessage, updateTroubleshootingMessage } from '../../services/info'
import { troubleshootingMessage as defaultMessage } from '../../utils/config'

const KonfigLoginInfo = () => {
    const [message, setMessage] = useState('')
    const [loading, setLoading] = useState(true)
    const [status, setStatus] = useState({ type: '', text: '' })

    useEffect(() => {
        const fetchMessage = async () => {
            try {
                const fetched = await getTroubleshootingMessage()
                setMessage(fetched || defaultMessage)
            } catch (error) {
                console.error('Failed to fetch troubleshooting message:', error)
                setMessage(defaultMessage)
            } finally {
                setLoading(false)
            }
        }
        fetchMessage()
    }, [])

    const handleSave = async (e) => {
        e.preventDefault()
        setStatus({ type: '', text: '' })
        try {
            const updated = await updateTroubleshootingMessage(message)
            setMessage(updated)
            setStatus({ type: 'success', text: 'Kirjautumisikkunan ongelmaviesti tallennettu onnistuneesti!' })
        } catch (error) {
            console.error('Failed to save troubleshooting message:', error)
            setStatus({ type: 'danger', text: 'Viestin tallennus epäonnistui.' })
        }
    }

    if (loading) {
        return <Container className="mt-4"><p>Ladataan tietoja...</p></Container>
    }

    return (
        <Container className="mt-4 collisionContainer">
            <h3>Kirjautumisikkunan tiedot</h3>
            <p>
                Tällä sivulla voit muokata kirjautumisikkunassa näytettävää ohjetekstiä (esim. ongelmatilanteiden yhteydenottotietoja).
            </p>

            {status.text && (
                <Alert variant={status.type} onClose={() => setStatus({ type: '', text: '' })} dismissible>
                    {status.text}
                </Alert>
            )}

            <Form onSubmit={handleSave} className="mt-3">
                <Form.Group className="mb-3">
                    <Form.Label><b>Kirjautumisikkunan ongelmaviesti (Troubleshooting message)</b></Form.Label>
                    <Form.Control
                        as="textarea"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Syötä kirjautumisikkunan teksti..."
                    />
                </Form.Group>

                <Button variant="primary" type="submit">
                    Tallenna
                </Button>
            </Form>
        </Container>
    )
}

export default KonfigLoginInfo
