import React, { useState, useEffect } from 'react'
import { Redirect, Route, Switch, useRouteMatch } from 'react-router-dom';
import { useAlert } from 'react-alert'
import { confirmAlert } from 'react-confirm-alert';
import 'react-confirm-alert/src/react-confirm-alert.css';

import PrivacyPolicy from '../Privacy';
import PrivacyPolicyEN from '../PrivacyEN';

import UserSettings from '../UserSettings';
import GroupEdit from './GroupEdit';
import EditOccasion from './ohjauskerratPage/EditOccasion';
import NewCard from './ohjauskerratPage/NewCard';
import Occasions from './ohjauskerratPage/Occasions';
import Students from './opiskelijatPage/Students';
import { getGroupRedux, updateGroupRedux, createCardRedux, updateCardRedux, removeCardRedux } from '../../reducers/groupReducer';
import { connect, useDispatch } from 'react-redux'
import Occasion from '../subcomponents/Occasion';
import IlmoitusTaulu from '../ilmoitusTaulu/IlmoitusTaulu';
import { getAnnouncementsRedux } from '../../reducers/messageReducer';
import Suunnitelmat from './suunnitelmatPage/SuunnitelmaContainer'
import ManuaalitPage from '../ManuaalitPage.jsx'

const UserPage = ({ user, group, trans, textFieldSizes }) => {
    const [occasions, setOccasions] = useState([])
    const [students, setStudents] = useState(0)
    const alert = useAlert()
    const dispatch = useDispatch()
    const TIMEOUT = 2000

    const match = useRouteMatch('/ohjauskerrat/:id')
    const occasion = match
        ? occasions?.find(occasion => occasion?.id === match.params.id)
        : null

    const editMatch = useRouteMatch('/edit/:id')
    const editOccasion = editMatch
        ? occasions.find(occasion => occasion.id === editMatch.params.id)
        : null

    useEffect(() => {
        if (user) {
            dispatch(getGroupRedux()) 
            dispatch(getAnnouncementsRedux())
        } else {
            dispatch({ type: 'LOGGED_OUT' })
        }
    }, [dispatch, user])

    useEffect(() => {
        if (user && group.occasions && group['students']) {
            setOccasions(group.occasions)
            setStudents(group['students'].length)
        }
    }, [group, user])

    

 

    const removeCard = async (id) => {
        const occasionToRemove = occasions.find(o => o.id === id)
        confirmAlert({
            title: `${trans['Poista']} ${trans['kortti']}`,
            message: `${trans['haluatkovarmastipoistaa']} ${occasionToRemove.otsikko}?`,
            buttons: [
                {
                    label: trans['Kylla'],
                    onClick: async () => {
                        dispatch(removeCardRedux(occasionToRemove)).then(a => {
                            alert.show(`${trans['Kortti']} "${occasionToRemove.otsikko}" ${trans['poistettu']}!`, { type: "success", timeout: TIMEOUT })

                        }).catch(e => {
                            alert.show(`${trans['Korttia']} "${occasionToRemove.otsikko}" ${trans['eionnistuttupoistamaan']}! ${e?.response?.data}!`, { type: "error" })
                        })
                    }
                },
                {
                    label: trans['Ei'],
                    onClick: () => { }
                }
            ]
        })

    }
    const updateGroup = async (newGroup) => {
        try {
            dispatch(updateGroupRedux(newGroup))
        } catch (exception) {
            console.log(exception)
        }
    }

    const createCard = async (newCard) => {
        dispatch(createCardRedux(newCard)).then(a => {
            alert.show(`${trans['Uusi']} ${trans['kortti']} ${trans['luotu']}`, { type: "success", timeout: TIMEOUT })
        }).catch(e => {
            alert.show(`${trans['jotainmenipieleen']}, ${e?.response?.data}`, { type: "error" })
        })
    }


    // kortin(occasion) palautus ja editointi
    const updateCard = async (card, edit) => {
        dispatch(updateCardRedux(card)).then(a => {
            if (edit) {
                alert.show(`${trans['Kortti']} ${trans['talletettu']}`, { type: "success", timeout: TIMEOUT })
            } else { alert.show(`${card.otsikko} ${trans['Palautettu']}!`, { type: "success", timeout: TIMEOUT }) }
        }).catch(e => {
            alert.show(e?.response?.data?.error, { type: "error" })
        })
    }


    return (
        <div className="minwidth">
            <Switch>
                <Route path="/suunnitelmat">
                    <Suunnitelmat students={group} trans={trans} user={user}></Suunnitelmat>
                </Route>
                <Route path="/ohjauskerrat/:id">
                    {occasion ? <Occasion occasion={occasion} group={group} updateCard={updateCard} user={user} trans={trans} textFieldSizes={textFieldSizes} /> : <Redirect to="/" />}
                </Route>
                <Route path="/asetukset">
                    <UserSettings user={user} occasions={occasions} trans={trans} textFieldSizes={textFieldSizes}></UserSettings>
                </Route>
                <Route path="/edit/:id">
                    {editOccasion ? <EditOccasion occasion={editOccasion} updateCard={updateCard} trans={trans} textFieldSizes={textFieldSizes} user={user} /> : <Redirect to="/" />}
                </Route>
                <Route path="/opiskelijat">
                    <Students students={group} trans={trans} studentCount={students}/>
                </Route>
                <Route path="/pienryhma">
                    <GroupEdit group={group} updateGroup={updateGroup} trans={trans} />
                </Route>
                <Route path="/uusikortti">
                    <NewCard createCard={createCard} role={user.role} trans={trans} textFieldSizes={textFieldSizes} />
                </Route>
                <Route path="/tietosuoja">
                    {user.language === 'fi' ? <PrivacyPolicy /> : <PrivacyPolicyEN />}
                </Route>
                <Route path="/manuaalit">
                    <ManuaalitPage user={user} trans={trans}/>
                </Route>
                <Route path="/ilmoitukset">
                    <IlmoitusTaulu user={user} trans={trans}></IlmoitusTaulu>
                </Route>
                <Route path="/">
                    <Occasions
                        occasions={occasions}
                        group={group}
                        createCard={createCard}
                        removeCard={removeCard}
                        role={user.role}
                        trans={trans}
                        user={user}
                    />
                </Route>
            </Switch>
        </div>
    )
}
const mapDispatchToProps = {
    getGroupRedux,
    updateCardRedux,
    createCardRedux,
    removeCardRedux,
    getAnnouncementsRedux
}
const mapStateToProps = (state) => {
    return {
        group: state.group
    }
}
const connectedUserPage = connect(mapStateToProps, mapDispatchToProps)(UserPage)
export default connectedUserPage
