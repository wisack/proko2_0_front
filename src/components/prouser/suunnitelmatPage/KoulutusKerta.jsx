import React, { useState } from 'react';
import { Table, Form, Button } from 'react-bootstrap';
import { setTrainingHours } from '../../../services/user';

const KoulutusKerta = ({ user, indeksi, tunnit, kerta, trans, refreshData }) => {
  const [inputValue, setInputValue] = useState('');
  const parseValue = tunnit ? tunnit.find(item => item.koulutusId === kerta._id) : null;

  const handleButtonClick = async () => {
    const userLang = user && user.role === 'kummi' ? 'en' : 'fi';
    const numInput = parseInt(inputValue !== '' ? inputValue : '0', 10);
    const load = { 
      selectedLanguage: userLang, 
      idx: indeksi, 
      actualizedBilling: isNaN(numInput) ? 0 : numInput 
    };

    try {
      await setTrainingHours(load);
      setInputValue('');
      if (refreshData) {
        await refreshData();
      }
    } catch (error) {
      console.error('Failed to set training hours:', error);
    }
  };

  return (
    <>
      <i style={{ width: "100%" }}></i>
      <Table bordered style={{ width: "100%", backgroundColor: "rgb(240,240,240)", paddingTop: 0, paddingBottom: 0 }}>
        <tbody>
            <tr>
              <td className="kirjauspohjatd" style={{ padding: 0}}>{trans['AIHE']}</td>
              <td className="kirjauspohjatd" style={{ padding: 0}}>{trans['MaksimiKesto']}</td>
              <td className="kirjauspohjatd" style={{ padding: 0}}>{trans['ToteutunutKesto']}</td>
            </tr>
            <tr>
              <td className="kirjauspohjatd">{kerta.tapahtuma}</td>
              <td className="kirjauspohjatd"> {kerta.laskutus}{" "}h </td>
              <td className="kirjauspohjatd"><u>{parseValue ? (parseValue.actualizedBilling / 60).toFixed(2) : 0}{" "}h</u></td>
          </tr>
            <tr>
              <td>
                <Form onSubmit={(e) => { e.preventDefault(); handleButtonClick(); }}>
                  <div className="form-row align-items-center">
                    <div className="col-auto"></div>
                    <div className="col-auto">
                      <input type="number" className="form-control mb-2"
                      placeholder={trans['minuuteissa']} 
                      value={inputValue} 
                      step="1" 
                      inputMode="numeric"
                      onChange={(e) => { let val = e.target.value;
                      if (val === '') { setInputValue(''); return; } 
                      val = val.replace(/[^0-9]/g, ''); 
                      setInputValue(val); 
                      }} 
                      />
                    </div>
                    <div className="col-auto">
                      <Button type="submit">
                        {trans['Submit']}
                      </Button>
                    </div>
                  </div>
                </Form>
              </td>
            </tr>
        </tbody>
      </Table>
      <p></p>
    </>
  );
};

export default KoulutusKerta;
