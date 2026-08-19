import React, { useState, useEffect } from 'react'
import { Container } from 'react-bootstrap'
import {
    Switch, Route, useRouteMatch
} from 'react-router-dom'
import FileReader from './FileReader.jsx'
import EditedOccasions from './EditedOccasions.jsx'
import SuperOccasion from '../superuser/SuperOccasion.jsx'
import GroupOverviewStatsView from "../superuser/groupOverview/GroupOverviewStatsView.jsx"
import OccasionCardStatsView from "../superuser/occasionCardStats/OccasionCardStatsView.jsx"
import PrivacyPolicy from '../Privacy.jsx'
import PrivacyPolicyEN from '../PrivacyEN.jsx'

import AllInfo from './AllInfo.jsx'
import UserSettings from '../UserSettings.jsx'
import Collisions from './Collisions.jsx'
import adminService from '../../services/admin.js'
import Konfiguraatio from './Konfiguraatio.jsx'
import './admin.css'
import { navbarPop } from '../../utils/functions.js'


const AdminPage = ({ user, trans, textFieldSizes }) => {
    const [allUsers, setAllUsers] = useState([])  
    const occasionMatch = useRouteMatch('/muokatutkortit/:id')
    const [isLoading, setIsLoading] = useState(false);
    const [translations, setTranslations] = useState({})
    
    navbarPop()
    useEffect(async () => {
        setIsLoading(true);
        adminService.getAll().then(users =>
            {
                setIsLoading(false);
                setAllUsers(users);
            }
        )
        const all = await adminService.getProgrammes()
        
        
    }, [])

    useEffect(() => {
        setTranslations(trans)
    }, [trans])

    return (
        <div className="rootDiv">
            <Container>
                <Switch>
                    <Route path="/luopienryhmat">
                        <FileReader setAllUsers={setAllUsers} />
                    </Route>
                    <Route path="/asetukset">
                        <UserSettings user={user} trans={translations} textFieldSizes={textFieldSizes}></UserSettings>
                    </Route>
                    <Route path="/tietosuoja">
                        {user.language === 'fi' ? <PrivacyPolicy /> : <PrivacyPolicyEN />}
                    </Route>
                    <Route path="/muokatutkortit/:id">
                        <SuperOccasion user={user} id={occasionMatch} trans={translations} textFieldSizes={textFieldSizes} />
                    </Route>

                    <Route path="/muokatutkortit">
                        <EditedOccasions />
                    </Route>
                    <Route path="/oletuskortit">
                        <OccasionCardStatsView/>
                    </Route>
                    <Route path="/yhteenveto">
                        <GroupOverviewStatsView/>
                    </Route>
                    <Route path="/collisions">
                        <Collisions allUsers={allUsers} setAllUsers={setAllUsers}></Collisions>
                    </Route>
                    <Route path="/konfiguraatio">
                        <Konfiguraatio user={user} trans={translations} textFieldSizes={textFieldSizes}></Konfiguraatio>
                    </Route>
                    <Route path="/">
                        <AllInfo isLoading={isLoading} allUsers={allUsers} setAllUsers={setAllUsers} />
                    </Route>
                </Switch>
            </Container>
        </div>
    )
}

export default AdminPage
