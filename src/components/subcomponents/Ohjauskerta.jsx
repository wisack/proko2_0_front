import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import { Button, Row, Col, Card, Badge } from 'react-bootstrap'
import 'react-circular-progressbar/dist/styles.css'
import { IoMdTrash, IoMdCreate } from "react-icons/io"
import { format, parseISO, isToday, isTomorrow } from 'date-fns'
import { color, navbarPop } from '../../utils/functions'
import { HiStar} from "react-icons/hi"
import { FiEdit} from "react-icons/fi"

import { clearOccasionModifications } from '../../utils/functions'

const FeedbackFooter = ({feedback, trans}) => {
    const textStyle = {"margin": "0px", "backgroundColor": "#ffffffff"}

    const ok_title = "Ok";
    const good_title = trans["Hyva"];
    const bad_title = trans["Vaatiikehittamista"];
    

    const ok_count = feedback.ok;
    const good_count = feedback.good;;
    const bad_count = feedback.needsimproving;
    const total_count = ok_count + good_count + bad_count;
    

    const toPercentage = (count) => {
        return  `${total_count ? (count / total_count * 100).toFixed(0) : 0} %`;
    }
    return (
        <Card.Footer>
            <div style={{"display": "grid",
                         "gridTemplateColumns": "repeat(4, 1fr)",
                         "fontSize": "14px",
                         "gridGap": "2px",
                         "margin": "-10px",
                         "marginLeft": "-20px",
                         "marginRight": "-20px"}}>
                
                <p style={textStyle}><b>{bad_title}</b></p> 
                <p style={textStyle}><b>{ok_title}</b></p> 
                <p style={textStyle}><b>{good_title}</b></p>
                <p style={textStyle}><b>{trans["Palautteita"]}</b></p>
                <p style={textStyle}>{toPercentage(bad_count)}</p>
                <p style={textStyle}>{toPercentage(ok_count)}</p>
                <p style={textStyle}>{toPercentage(good_count)}</p>
                <p style={textStyle}>{total_count ? total_count : 0}</p>
            </div>
        </Card.Footer>   
    )
}
const Ohjauskerta = ({ occasion, group, role, removeCard, trans, watch }) => {
    navbarPop()
    const punaviher = localStorage.getItem('colorscheme') === 'punaviher' ? true : false

    const today = (date) => {
        if (isToday(parseISO(date))) {
            return (<><b>{trans['Tanaan']}</b> {format(parseISO(date), 'HH:mm')} </>)
        }
        else if (isTomorrow(parseISO(date))) {
            return (`${trans['Huomenna']} ${format(parseISO(date), 'HH:mm')}`)
        }
        return (
            format(parseISO(date), 'dd/MM/yyyy HH:mm')
        )
    }
    const isCustomOccasion = (occasion) => {
        if(!occasion)
            return false;
        return occasion.muokattuKortti?.id === occasion.alkuperainenKortti?.id;
    }
    const isModifiedOccasion = (occasion) => {
        return occasion.muokattu;
    }
    const DoOccasionIcons = () => {
        const iconSize = 30;
        const isModified = isModifiedOccasion(occasion);
        const isCustom = isCustomOccasion(occasion);
        if(!isModified && !isCustom)
            return null;
        return (
            <>
                <br/>
                {isModified && <FiEdit style={{"color": "black"}} size={iconSize}/>}
                {isCustom && <HiStar style={{"color": "orange"}}size={iconSize}/>}
            </>
        );
    }
    const clearModificationsIfNotModifiedCard = (occasion) => {
        if(!occasion.muokattu){
            clearOccasionModifications(occasion); //remove modification done to the card in the modify card view
        }
    }
    if(occasion.suoritettu) {
        const paikallaIds = occasion.paikalla.map(s => s.id)
        const differences = group.students?.filter(student => !paikallaIds.includes(student.id))
        const kesto = (occasion.kesto / 60).toFixed(2)
        const sisallytysKesto = (occasion.sisallytysKesto / 60).toFixed(2)
        return (
            <Card className="text-center occasion-card mx-auto" border="success" style={{ borderWidth: 4, marginTop: 20 }}>
                <Card.Header sstyle={{ paddingBottom: 0 }}>
                    <p style={{ marginBottom: 0 }}>
                        <b>
                            {occasion.otsikko}
                        </b>
                        <DoOccasionIcons/>
                        <br/>
                        <Badge pill variant={punaviher ? "dark" : "success"}>{trans['Palautettu']}</Badge>{' '}
                        <Badge pill variant="primary">{trans['kestoOhjauskerrat']} : {kesto}h</Badge>{' '}
                        <Badge pill variant="primary">{trans['kestoSisallytysOhjauskerrat']} : {sisallytysKesto}h</Badge>{' '}
                        <Badge pill variant={differences.length > 0 ? punaviher ? "secondary" : "danger" : punaviher ? "secondary" : "success"}>{trans['Paikalla']} {`${(group.students.length - differences.length)}/${group.students.length}`}</Badge>
                        <br /> {format(parseISO(occasion.date), 'dd/MM/yyyy HH:mm')}
                    </p>
                </Card.Header>
                <Card.Body className="justify-content-md-center">
                    <Link to={`/ohjauskerrat/${occasion.id}`}><Button variant={punaviher ? "primary" : "success"}>{trans['katsopalautusta']}</Button></Link>
                </Card.Body>
                <FeedbackFooter feedback={occasion.palaute} trans={trans}/>
                {differences.length > 0 &&
                    <Card.Footer style={{ color: punaviher ? "black" : "red", fontSize: 13 }}>
                        {differences.map((poissaOlija, index) => (
                            <Fragment key={index}>
                                {poissaOlija.name}{(differences.length !== index + 1) && ", "}
                            </Fragment>
                        ))}
                    </Card.Footer>
                }
            </Card>
        )
    } else if (watch) {
        return (
            <Card className="text-center occasion-card mx-auto" border="dark" style={{ minWidth: "20em", marginTop: 20 }}>
                <Card.Header>
                    <p>
                        <b>
                            {occasion.otsikko}
                        </b>
                        <DoOccasionIcons/>
                        <br/>
                        {format(parseISO(occasion.date), 'dd/MM/yyyy HH:mm')}
                    </p>
                </Card.Header>
                <Card.Body className="super-aihe">
                    <Row>
                        <Col>
                            <Link to={`/ohjauskerrat/${occasion.id}`}><Button variant={punaviher ? "info" : "primary"}>{trans['katsokorttia']}</Button></Link>
                        </Col>
                    </Row>
                </Card.Body>
            </Card>
        )
    } else { //Ohjauskertaa ei ole vielä palautettu, muokkaus ja poisto ovat vielä mahdollisia
        return (
            <Card className="text-center occasion-card mx-auto" border="dark" style={{ marginTop: 20 }}>
                <Card.Header>
                    <p>
                        <b>
                            {occasion.otsikko}
                        </b>
                        <DoOccasionIcons/>
                        <br />
                        {today(occasion.date)}
                    </p>
                </Card.Header>
                <Card.Body style={{ margin: "auto" }}>
                    <Row>
                        <Col>
                            <Link to={`/ohjauskerrat/${occasion.id}`}>
                                <Button style={{ backgroundColor: color(role), border: 0 }}
                                        onClick={(it) => clearModificationsIfNotModifiedCard(occasion)}
                                >
                                    {trans['palautakortti']}
                                </Button></Link>
                        </Col>
                    </Row>
                    <Row style={{ marginTop: 10 }}>
                        <Col>
                            <Link to={`/edit/${occasion.id}`}><button className="btn btn-info btn-circle"><IoMdCreate /></button></Link>
                            <button className={punaviher ? "btn-secondary btn-circle" : "btn-danger btn-circle"} onClick={() => removeCard(occasion.id)}> <IoMdTrash /> </button>
                        </Col>
                    </Row>
                </Card.Body>
            </Card>
        )
    }
}

export default Ohjauskerta
