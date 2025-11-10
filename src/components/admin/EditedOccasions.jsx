import React, { useState, useEffect, Fragment } from 'react'
import { Container, Table } from 'react-bootstrap'
import adminService from '../../services/admin'
import Ohjauskerta from './Ohjauskerta'

const EditedOccasions = () => {
  const [occasions, setOccasions] = useState([])

  useEffect(() => {
    adminService.getEdited().then(foundOccasions =>
        setOccasions(foundOccasions.filter(it => it.muokkaus?.length)))
  }, [])

  const output = []

  occasions.forEach((item) => {
    var existing = output.filter((v, i) => {
      return v.otsikko === item.otsikko;
    });
    if (existing.length) {
      var existingIndex = output.indexOf(existing[0]);
      output[existingIndex].muokkaus = output[existingIndex].muokkaus.concat({ teksti: item.muokkaus, id: item.id });
    } else {
      if (typeof item.muokkaus == 'string')
        item.muokkaus = [{ teksti: item.muokkaus, id: item.id }];
      output.push(item);
    }
  })

  return (
    <Container>
      <Table className="adminTable">
        <tbody>
          <tr>
            <th>Ohjauskortti</th>
            <th>Muokkausten määrä</th>
            <th>Näytä palaute</th>
          </tr>
          {output.sort((o1, o2) => { return (o2.muokkaus.length - o1.muokkaus.length) }).map((occasion, index) => (
            <Fragment key={index}>
              <Ohjauskerta occasion={occasion} />
            </Fragment>
          )
          )}
        </tbody>
      </Table>
      <div>
        Tällä sivulla näet kuinka paljon muokkauksia ohjauskortteihin on tehty. Näytä-painikkeella näet ohjaajan antaman
        palautteen, jos ohjaaja on sellaista antanut.
      </div>
    </Container>
  )
}

export default EditedOccasions
