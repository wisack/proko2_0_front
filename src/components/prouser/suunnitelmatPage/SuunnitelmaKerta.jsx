import { Table, Form, Button } from 'react-bootstrap'
import { suunnitelma, insertPlanning } from '../../../services/user';


const SuunnitelmaKerta = ({ diary, setDiary, diaryDuration, setDiaryDuration, trans }) => {

  const handleDiaryChange = (e) => setDiary(e.target.value);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await insertPlanning(diaryDuration)
    await suunnitelma(diary)
  };

  return (
    <>
      
      <Table bordered style={{ width: '100%', backgroundColor: 'rgb(240,240,240)', paddingTop: 0, paddingBottom: 0, paddingLeft: 0 }}>
        <tbody>
          <tr>
            <td>
              <Form onSubmit={handleSubmit}>
                
                  <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1">
                    <Form.Label>{trans['SuunnitelmaPaivakirja']}</Form.Label>
                  
                    <Form.Control as="textarea" rows={10} value={diary} onChange={handleDiaryChange} />
                  </Form.Group>

                  <Form.Group className="mb-3" controlId="exampleForm.ControlNumarea1">
                    <Form.Label>{trans['Suunnitelmat']} {trans['minuuteissa']}</Form.Label>
                   
                    <Form.Control type="number"
                      value={diaryDuration ?? ''} 
                      step="1" 
                      inputMode="numeric"
                      onChange={(e) => { let val = e.target.value;
                      if (val === '') { setDiaryDuration(''); return; } 
                      val = val.replace(/[^0-9]/g, ''); 
                      setDiaryDuration(val); 
                      }} 
                    />
                  </Form.Group>
                  <Button type="submit">
                    {trans['Submit']}
                  </Button>
                
              </Form>
            </td>
          </tr>
        </tbody>
      </Table>
      <p></p>
    </>
  );
}

export default SuunnitelmaKerta