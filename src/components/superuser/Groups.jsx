import { Card, CardDeck, Container, Row, Button, Badge } from 'react-bootstrap'
import CircularProgressBar from '../subcomponents/CircularProgressBar'
import { Link } from 'react-router-dom'
import { color, laskeKertyma, navbarPop } from '../../utils/functions'
import SpecialButtons from './Special/SpecialButtons'

const Groups = ({ groups, user, trans, allSciences, handleGroups, showScience, handleSubGroups, subGroup }) => {
    navbarPop()

    const suoritukset = (occasions) => {
        let suoritukset = 0
        occasions.forEach(occasion => {
            if (occasion.suoritettu) {
                suoritukset += 1
            }
        })
        return suoritukset
    }

    return (
        <Container className="supergroups-container">
            <div style={{ textAlign: "center" }}>
                <SpecialButtons allSciences={allSciences} user={user} handleGroups={handleGroups} trans={trans} showScience={showScience} handleSubGroups={handleSubGroups} subGroup={subGroup} ></SpecialButtons>
                <h2>{trans[showScience] ? trans[showScience] : showScience} {trans['pienryhmat']}</h2>

            </div>
            <CardDeck>
                {groups.sort(function (g1, g2) { return (suoritukset(g2.occasions) - suoritukset(g1.occasions)) }).map((group, index) => (
                    <Card className="text-center occasion-card mx-auto" style={{ marginTop: 20, borderWidth: 4, borderColor: color(group.user.role) }} key={`${group.name}~${index}`}>
                        <Card.Header><p style={{ margin: 0 }}>{group.name} {trans['pienryhma']}< br /> <Badge pill variant={laskeKertyma(group.occasions) >= 10 && suoritukset(group.occasions) === group.occasions.length ? "success" : "warning"}>{laskeKertyma(group.occasions) >= 10 && suoritukset(group.occasions) === group.occasions.length ? trans['ohjaussuoritettu'] : trans['ohjauskesken']}</Badge> <Badge>{group.user.role ? trans[group.user.role.toUpperCase()] : trans['PRO']}</Badge> </p></Card.Header>
                        <Card.Body>
                            <CircularProgressBar trans={trans} occasions={group.occasions} styleInfo={'smallicons'}
                            ></CircularProgressBar>
                            <Row className="justify-content-center superGroupRow row">
                                <Link to={`/pienryhmat/${group.id}`}><Button style={{ backgroundColor: color(group.user.role), border: 0 }}>{trans['Ohjauskerrat']}</Button></Link>
                            </Row>
                        </Card.Body>
                    </Card>
                )
                )}
            </CardDeck>
        </Container>
    )
}

export default Groups