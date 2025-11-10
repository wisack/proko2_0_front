import React, { useRef, useState, useEffect } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import Quill from 'quill';
import { Button, Spinner, Table, Form, Row, Col, ButtonGroup } from 'react-bootstrap';
import { getFullText, createFullText, getKoulutukset, saveKoulutukset, getTuntiRajat, saveTuntiRajat } from '../../services/plans';
import { max, set } from 'date-fns';
const Delta = Quill.import('delta');

const KonfigKoulutukset = () => {
  const [value, setValue] = useState(new Delta());
  const [loading, setLoading] = useState(true);
  const quillRef = useRef(null);
  const [rows, setRows] = useState([]);
  const [koulutuksetMaxHours, setKoulutuksetMaxHours] = useState('');
  const [suunnitelmatMaxHours, setSuunnitelmatMaxHours] = useState('');
  const [tuutoroinnitMaxHours, setTuutoroinnitMaxHours] = useState('');
  const [langSelection, setLangSelection] = useState('fi');

  // Koulutus table
  useEffect(() => {
    const fetchKoulutusData = async () => {
      try {
        const data = await getKoulutukset(langSelection);
        if (Array.isArray(data) && data.length > 0) {
          const formatted = data.map((item) => ({
            tapahtuma: item.tapahtuma || '',
            laskutus: item.laskutus || '',
          }));
          setRows(formatted);
        } else {
          setRows([{ tapahtuma: '', laskutus: '' }]);
        }
      } catch (err) {
        console.error('Error loading:', err);
        setRows([{ tapahtuma: '', laskutus: '' }]);
      }
    };
    fetchKoulutusData();

    const fetchHoursLimits = async () => {
      try {
        const limits = await getTuntiRajat(langSelection);
        if (limits.koulutusRaja !== null) {
          setKoulutuksetMaxHours(limits.koulutusRaja);
        } else {
          setKoulutuksetMaxHours('');
        }
        if (limits.suunnitelmaRaja !== null) {
          setSuunnitelmatMaxHours(limits.suunnitelmaRaja);
        } else {
          setSuunnitelmatMaxHours('');  
        }
        if (limits.tuutorointiRaja !== null) {
          setTuutoroinnitMaxHours(limits.tuutorointiRaja);
        } else {
          setTuutoroinnitMaxHours('');
        }
      } catch (error) {
        console.error('Error fetching hour limits:', error);
      }
    };
    fetchHoursLimits();
  }, [langSelection]);  

  // Info text loading
  useEffect(() => {
    const fetchSavedText = async () => {
      try {
        const data = await getFullText(langSelection);
        if (data) {
          setValue(data);
        } else {
          const placeholder = new Delta().insert(
            'Kirjoita teksti tähän (ei vielä tallennettu)...\n'
          );
          setValue(placeholder);
        }
      } catch (error) {
        console.error('Failed to load saved text:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSavedText();
  }, [langSelection]);

  const handleSave = async () => {
    const editor = quillRef.current?.getEditor();
    if (!editor) return;

    try {
      const content = editor.getContents();
      await createFullText(content, langSelection);
      alert('Tallennettu onnistuneesti');
    } catch (error) {
      console.error('Error saving content:', error);
      alert('Tallennus epäonnistui');
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center mt-4">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Ladataan...</span>
        </Spinner>
      </div>
    );
  }

 //--- Koulutus table handlers ---
  const handleAddRow = () => {
    setRows([...rows, { tapahtuma: '', laskutus: '' }]);
  };

  const handleRemoveRow = (index) => {
    const newRows = rows.filter((_, i) => i !== index);
    setRows(newRows.length ? newRows : [{ tapahtuma: '', laskutus: '' }]);
  };

  const handleChange = (index, field, value) => {
  const updated = [...rows];
  updated[index] = { ...updated[index], [field]: value };
  setRows(updated);
};

  const handleDateSave = async () => {
    try {
      const formatted = rows.map((r) => ({
        tapahtuma: r.tapahtuma,
        laskutus: parseFloat(r.laskutus) || 0,
      }));

      await saveKoulutukset(formatted, langSelection);
      alert('Tallennettu onnistuneesti!');
    } catch (err) {
      console.error('Error saving:', err);
      alert('Tallennus epäonnistui.');
    }
  };
  
  const handleLimitsSave = async () => {
    const hourlimits = {
      koulutusRaja: Number(koulutuksetMaxHours),
      suunnitelmaRaja: Number(suunnitelmatMaxHours),
      tuutorointiRaja: Number(tuutoroinnitMaxHours),
    };
    try {
      await saveTuntiRajat(hourlimits, langSelection);
      alert('Tallennettu onnistuneesti');
    } catch (err) {
      console.error('Saving failed', err);
      alert('Tallennus epäonnistui');
    }
  };

  return (
    <>
      <div className="d-flex justify-content-center mt-3">
      <ButtonGroup>
        <Button
          variant={langSelection === "en" ? "primary" : "outline-primary"}
          onClick={() => setLangSelection("en")}
        >
          English
        </Button>
        <Button
          variant={langSelection === "fi" ? "primary" : "outline-primary"}
          onClick={() => setLangSelection("fi")}
        >
          Suomi
        </Button>
      </ButtonGroup>
    </div> 
    <div>
      <ReactQuill
        ref={quillRef}
        theme="snow"
        value={value}
        onChange={setValue}
        placeholder="Kirjoita teksti tähän..."
        modules={{
          toolbar: [
            ['italic', 'underline', 'bold'],
            [{ header: [1, 2, false] }],
            [{ list: 'bullet' }],
            ['clean'],
          ],
        }}
      />

      <div className="mt-3">
        <Button variant="success" onClick={handleSave}>
          Tallenna
        </Button>
      </div>
    </div>

      <div style={{ marginTop: '40px' }}>
    <h4>Koulutukset</h4>
    <p>Merkkaa järjestettävät koulutukset ja niiden maksimi laskutettava kesto tunteina (esim. 1 tai 0,5)</p>
    <Table bordered hover>
      <thead>
        <tr>
          <th>Tapahtuma</th>
          <th>Laskutus maksimi</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row, idx) => (
          <tr key={idx}>
            <td>
              <Form.Control
                type="text"
                value={row.tapahtuma || ''}
                onChange={(e) => handleChange(idx, 'tapahtuma', e.target.value)}
              />
            </td>
            <td>
              <Form.Control
                type="number"
                step="1"
                value={row.laskutus || ''}
                onChange={(e) => handleChange(idx, 'laskutus', e.target.value)}
              />
            </td>
            <td>
              <Button
                variant="danger"
                size="sm"
                onClick={() => handleRemoveRow(idx)}
              >
                Poista
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>

    <Button variant="primary" onClick={handleAddRow} className="me-2">
      Lisää rivi
    </Button>

    <Button variant="success" onClick={handleDateSave}>
      Tallenna
    </Button>
  </div>
  <div>
        <div className="p-3 border rounded mt-3">
      <h5>Tuntirajat</h5>
      <Row className="align-items-center mb-3">
        <Col md={6}>
          <Form.Label>Maksimi laskutettava koulutusten tuntisumma</Form.Label>
          <Form.Control
            type="number"
            min="0"
            step="1"
            value={koulutuksetMaxHours}
            onChange={(e) => setKoulutuksetMaxHours(e.target.value)}
            placeholder="Syötä enimmäistunnit..."
          />
        </Col>
        </Row>
        <Row className="align-items-center mb-3">
        <Col md={6}>
          <Form.Label>Maksimi laskutettava suunnitelmien tuntisumma </Form.Label>
          <Form.Control
            type="number"
            min="0"
            step="1"
            value={suunnitelmatMaxHours}
            onChange={(e) => setSuunnitelmatMaxHours(e.target.value)}
            placeholder="Syötä enimmäistunnit..."
          />
        </Col>
      </Row>
      <Row className="align-items-center mb-3">
        <Col md={6}>
          <Form.Label>Maksimi laskutettava tuutoroinnin tuntisumma</Form.Label>
          <Form.Control
            type="number"
            min="0"
            step="1"
            value={tuutoroinnitMaxHours}
            onChange={(e) => setTuutoroinnitMaxHours(e.target.value)}
            placeholder="Syötä enimmäistunnit..."
          />
        </Col>
      </Row>
      <Button variant="success" onClick={handleLimitsSave}>
        Tallenna tuntirajat
      </Button>
    </div>
  </div>
  </>
  )
};

export default KonfigKoulutukset;
