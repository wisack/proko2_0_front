import { useEffect, useState } from 'react';
import { v4 as uuidv4 } from 'uuid'
import './muokatutkortit.css'
import { Link } from 'react-router-dom'


const EditedCollector = ({ cards, trans }) => {
    const [show, setShow] = useState(false)
    return (
        <div className="editedCollector">
            <div className="editedInfoContainer gray" onClick={() => setShow(!show)} >
                <div className="editedInfo">{cards[0].otsikko} </div>
                <div className="editedInfo">{trans['Muokkauksia']}: {cards.length}</div>
            </div>
            <div>
                {show && <div  >
                    {cards.map(c => (<div className="editedMuokkausInfo lightgray" key={uuidv4()}
                    >
                        <div>{c.muokkaus}</div>
                        <div className="editedInfo bold">{c.user.name}</div>
                        <div className="editedInfo"><Link to={`ohjauskerrat/${c.id}`} replace>{trans['Korttiin']}</Link> </div>


                    </div>))}
                </div>}
            </div>


        </div>
    )
}

const EditedPage = ({ editedOccasions, trans }) => {
    const [edited, setEdited] = useState([])    // occasions bundled by (same)header

    useEffect(() => {
        const map = Object.create(null)
        editedOccasions.forEach(e => {
            const tag = e.otsikko.split(' ').join('')
            if (!map[tag]) {
                map[tag] = [e]
            } else {
                map[tag].push(e)
            }
        })
        const sameHeader = []
        // grouping occasions that have the same headline (otsikko)  together
        Object.values(map).forEach(v => sameHeader.push(v))
        setEdited(sameHeader)
    }, [editedOccasions])

    return (
        <div className="editedPageContainer">
            {edited.map(e => (<EditedCollector key={uuidv4()} cards={e} trans={trans}></EditedCollector>))}
        </div>)
}

export default EditedPage