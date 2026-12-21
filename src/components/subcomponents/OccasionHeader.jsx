import { Fragment, useState } from 'react'
import { Row, Col } from 'react-bootstrap'
import DatePicker, { registerLocale } from 'react-datepicker'
import fi from 'date-fns/locale/fi'
import { v4 as uuidv4 } from 'uuid'
import parseISO from 'date-fns/parseISO'
import { getTavat } from '../../utils/functions'
import { enGB } from 'date-fns/locale'


registerLocale('fi', fi)

registerLocale('en-US', enGB)


/**
 * 
 * @param {*} param0 
 * @returns 
 * watch param is for superuser use, he/she should only be able to watch.
 * Superuser use case only occasion and watch=true params needed for this to work
 */
const OccasionHeader = ({ ohjauspaikka, watch, ohjaustapa, occasion, setOhjauspaikka, setOhjaustapa, startDate, setStartDate, trans, user }) => {
    const [customValue, setCustomValue] = useState('');
    const minDate = new Date();
    minDate.setMonth(user.role === "pro" ? minDate.getMonth() - 5 : minDate.getMonth() - 11); //limit date to four months ago so statistics don't get too big with fake dates

    const tavat = getTavat()
    const fake = () => {
        return null
    }
    const ohjaustapaHandler = (tapa) => {
        if (!watch) {
            sessionStorage.setItem('ohjaustapa' + occasion.otsikko + occasion.id, tapa)
            setOhjaustapa(tapa)
                if (tapa !== 'custom') {
                    setCustomValue('');
                }
        }
    }
    const datePersist = (date) => {
        sessionStorage.setItem('date' + occasion.otsikko + occasion.id, date.toISOString())
    }
    const handleOhjausPaikka = (paikka) => {
        if (paikka === "") {
            sessionStorage.setItem('ohjauspaikka' + occasion.otsikko + occasion.id, "-")
        } else {
            sessionStorage.setItem('ohjauspaikka' + occasion.otsikko + occasion.id, paikka)
        }
        setOhjauspaikka(paikka)
    }

    const ohjauspaikkaHandler = setOhjauspaikka ? handleOhjausPaikka : fake
    const date = startDate ? startDate : parseISO(occasion.date)
    const startdateHandler = setStartDate ? setStartDate : fake

    return (
        <div>
            <Row xs={1} md={2} style={{ backgroundColor: "rgb(242,242,242)", margin: 0 }}>
                <Col className="occasionCol text-center">
                    {trans['AIHE']}: <b>{occasion.otsikko}</b>
                </Col>
                <Col className="occasionCol text-center">
                    <DatePicker
                        disabled={watch}
                        selected={date}
                        minDate={minDate}
                        onChange={(date) => { startdateHandler(date); datePersist(date) }}
                        locale={user.language === "fi" ? fi : enGB}
                        showTimeSelect
                        timeFormat="p"
                        timeIntervals={15}
                        dateFormat="Pp"
                    />
                </Col>
            </Row>
            <Row xs={1} md={2} style={{ backgroundColor: "rgb(242,242,242)", margin: 0 }}>
                <Col className="occasionCol" id="upperTd">
                    {trans['Ohjauspaikka'] + ': '}
                    <input
                        style={{marginTop: "10px"}}
                        type="text"
                        value={`${ohjauspaikka}`}
                        id="ohjauspaikka"
                        onChange={({ target }) => ohjauspaikkaHandler(target.value)}
                        disabled={watch}
                    /> {" "}{trans['jaTapa']}:
                </Col>
                <Col className="occasionCol" id="lowerTd">
                    {tavat.map(tapa => (
                        <Fragment key={uuidv4()}>
                             <input style={{ marginLeft: "3px" }} type="radio" name="filter" checked={ohjaustapa === tapa}
                                onChange={() => ohjaustapaHandler(tapa)}  /> {trans[tapa]}
                        </Fragment>
                    )
                    )}
                        <br />
                        <Fragment key="custom">
                            <input
                            style={{ marginLeft: '3px' }}
                            type="radio"
                            name="filter"
                            checked={!tavat.includes(ohjaustapa)}
                            onChange={() => setOhjaustapa('')}
                            />
                            {" "}{trans['Muutoin']}:
                            <input
                            type="text"
                            value={!tavat.includes(ohjaustapa) ? ohjaustapa : ""}
                            onChange={(e) => setOhjaustapa(e.target.value)}
                            disabled={tavat.includes(ohjaustapa)}
                            style={{ marginLeft: '3px' }}
                            />
                        </Fragment>
                </Col>
            </Row>
        </div>)
}

export default OccasionHeader
