import { Fragment } from 'react'
import { Redirect, useHistory } from 'react-router-dom'
import { Container, Button, Row, CardDeck } from 'react-bootstrap'
import 'react-circular-progressbar/dist/styles.css'
import { parseISO } from 'date-fns'
import CircularProgressBar from '../subcomponents/CircularProgressBar'
import Ohjauskerta from '../subcomponents/Ohjauskerta'

const Group = ({ group, trans }) => {
  const history = useHistory()

  if (!group) { return (<Redirect to="/" />) }

  return (
    <Container className="rootDiv supergroups-container">
      <div style={{ textAlign: "center" }}>
        <h2>{group.name}</h2>
      </div>
      <Row className="justify-content-center" id="settingsProgress">
        <div className="smallerProgBar">
          <CircularProgressBar trans={trans} occasions={group?.occasions} styleInfo={'bigicons'} ></CircularProgressBar>
        </div>
      </Row>
      <CardDeck>
        {group.occasions.sort(function (o1, o2) { return (parseISO(o1.date) - parseISO(o2.date)) }).sort(function (o1, o2) { return o2.suoritettu - o1.suoritettu }).map(occasion => (
          <Fragment key={`${occasion.id}`}>
            {<Ohjauskerta occasion={occasion} group={group} trans={trans} watch={true}></Ohjauskerta>}
          </Fragment>
        )
        )}
      </CardDeck>
      <div className="text-center" style={{ marginTop: 30 }}>
        <Button onClick={() => history.push("/")}>
          {trans['Takaisin']}
        </Button>
      </div>
    </Container>
  )
}

export default Group