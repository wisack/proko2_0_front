import React, { useState, useEffect } from "react";
import { Form, Button, Container, Row, Col, Alert } from "react-bootstrap";
import { updateTranslation } from "../../services/translation"; 
import { set } from "date-fns";
import { translator2 } from '../../utils/languages';
const KonfigTranslations = ({user, trans}) => {

const [translations, setTranslations] = useState({});
const [modifiedKeys, setModifiedKeys] = useState(new Set());
const [language, setLanguage] = useState(user.language);
const [error, setError] = useState(null);

useEffect(async () => {
    const lang = await translator2(user.language);
    setTranslations(lang);
    setLanguage(user.language);
}, [user]);

const handleChange = (key, value) => {
setTranslations((prev) => ({
    ...prev,
    [key]: value,
}));

const original = translations[key];
if (value !== original && value !== "") {
    setModifiedKeys((prev) => new Set(prev).add(key));
} else {
    setModifiedKeys((prev) => {
    const updated = new Set(prev);
    updated.delete(key);
    return updated;
    });
}
};


const handleSave = async () => {
const emptyValueKeys = Object.entries(translations).filter(
    ([, value]) => value.trim() === ""
);

if (emptyValueKeys.length > 0) {
    setError("All translation values must be filled.");
    return;
}

const updates = {};
modifiedKeys.forEach((key) => {
    updates[key] = translations[key];
});

try {
      await updateTranslation(language, updates);
      setError(null);
      setModifiedKeys(new Set()); 
      const modified = await translator2(user ? user.language : 'fi');
      setTranslations(modified);
    } catch (err) {
      setError("Failed to save changes.");
    }
};

return (
<Container className="mt-4">
    <h3>Käännöslista</h3>
    <p>Voit muokata olemassaolevia käännöksiä alla olevasta listasta. Uusien käännösten lisääminen ei ole mahdollista. Jokaisella rivillä tulee olla käännös. On vaikea tietää käännöksen nimen perusteella missä käännös järjestelmässä
        sijaitsee, joten käännösten muokkaaminen kannattaa jättää mahdollisimman vähälle. Järjestelmään lisätään sujuvaan käyttöön tarvittavat koulutusohjelmat "Tutkinto-ohjelmat"-välilehdeltä. 
        Käytännössä tältä sivulta kannattaa muokata vain "tiedekuntaTietoSahko" käännöstä, mikä näytetään järjestelmässä tiedekunta-kohdissa. 
    </p>

    {error && (
    <Alert variant="danger" onClose={() => setError(null)} dismissible>
        {error}
    </Alert>
    )}
    <Button
    variant="success"
    onClick={handleSave}
    disabled={modifiedKeys.size === 0}
    >
    Save Changes ({modifiedKeys.size})
    </Button>

    {Object.entries(translations).map(([key, value]) => (
    <Form.Group
        key={key}
        className={`p-2 mb-2 border ${
        modifiedKeys.has(key) ? "border-warning bg-light" : "border-light"
        }`}
    >
        <Form.Label className="text-muted mb-1" style={{ fontSize: "0.85rem" }}>
        {key}
        </Form.Label>
        <Form.Control
        type="text"
        value={value}
        onChange={(e) => handleChange(key, e.target.value)}
        isInvalid={value.trim() === ""}
        />
    </Form.Group>
    ))}
</Container>
);
    
}

export default KonfigTranslations;