import { useState, useEffect } from 'react'
import Group from './Group.jsx'
import PrivacyPolicy from '../Privacy.jsx'
import PrivacyPolicyEN from '../PrivacyEN.jsx'
import SuperOccasion from './SuperOccasion.jsx'
import { useRouteMatch, Switch, Route } from 'react-router-dom'
import 'react-circular-progressbar/dist/styles.css'
import UserSettings from '../UserSettings.jsx'
import Groups from './Groups.jsx'
import Loading from '../subcomponents/Loading.jsx'
import StudentView from './oppilaat/StudentView.jsx'
import StudentsSuperPro from '../prouser/opiskelijatPage/StudentsSuperPro.jsx';
import ManuaalitPage from '../ManuaalitPage.jsx'
import { connect } from 'react-redux'
import { getSuperGroups } from '../../reducers/superGroupsReducer.js'
import { useDispatch } from 'react-redux'
import EditedPage from './muokatutkortit/EditedPage.jsx'
import Special from './Special/Special.jsx'
import { getOtherGroups } from '../../reducers/otherGroupsReducer.js';
//import { groupsData } from '../../utils/functions'
import IlmoitusTaulu from '../ilmoitusTaulu/IlmoitusTaulu.jsx'
import OccasionCardStatsView from "./occasionCardStats/OccasionCardStatsView.jsx"
import GroupOverviewStatsView from "./groupOverview/GroupOverviewStatsView.jsx"
import { getAnnouncementsRedux } from '../../reducers/messageReducer.js';

const SuperUserPage = ({ user, supergroups, trans, textFieldSizes, othergroups }) => {
    const [groups, setGroups] = useState([])
    const [editedOccasions, setEditedOccasions] = useState([])
    const [allSciences, setAllSciences] = useState([]) //for dekaani special buttons
    const [showScience, setShowScience] = useState(supergroups[0]?.science)
    const [subGroup, setSubGroup] = useState("ALL")
    const dispatch = useDispatch()
    //const [dataForVis, setData] = useState({}) //for datavisulization in special view
    useEffect(() => {
        dispatch(getSuperGroups())
        dispatch(getOtherGroups()) //other supergroups for dekaani view
        dispatch(getAnnouncementsRedux())
    }, [dispatch])
    
    useEffect(() => {
        const occasions = []
        supergroups.forEach(group => {
            occasions.push(...group.occasions.filter(o => o.muokattu && o.muokkaus?.length))
        });
        othergroups.forEach(group => {
            occasions.push(...group.occasions.filter(o => o.muokattu && o.muokkaus?.length))
        })
        setEditedOccasions(occasions)
        setGroups(supergroups)
        const otherSciences = Array.from(new Set(othergroups.map(g => g.science)))
        otherSciences.push(supergroups[0]?.science)
        setAllSciences(otherSciences)
        setShowScience(supergroups[0]?.science)
        //setData(groupsData(supergroups.concat(othergroups)))
    }, [supergroups, othergroups])

    //handles bachelor science filtering in /pienryhmat and /oppilaat
    const handleGroups = (science) => {
        if (science === supergroups[0]?.science) {
            setGroups(supergroups)
        } else {
            setGroups(othergroups.filter(g => g.science === science))
        }
        setShowScience(science)
        setSubGroup("ALL")
    }


    //handles "subgroup" (master's science) filtering in /pienryhmat and /oppilaat
    const handleSubGroups = (special) => {
        //for dekaani view startup
        if (special==="ALL" && supergroups[0]?.science !== "International students" ) {
            setGroups(othergroups.filter(g => g.science === "International students"))
        } //for int students super pro view
        else if (supergroups[0]?.science === "International students") {
            setGroups(supergroups.filter(g => g.user.intScience === special))
            if (special==="ALL") {
                setGroups(supergroups.filter(g => g.science === "International students"))
            }
        }
        else { //for dekaani view subgroups
            setGroups(othergroups.filter(g => g.user.intScience === special))
        }
        setSubGroup(special)
    }

    let loading = groups.length > 0 ? false : true

    const match = useRouteMatch('/pienryhmat/:id')
    const group = match
        ? groups.find(group => group.id === match.params.id)
        : null

    const matchPDF = useRouteMatch('/pdf/:id')
    const groupPDF = matchPDF
        ? groups.find(group => group.id === matchPDF.params.id)
        : null

    const occasionMatch = useRouteMatch('/ohjauskerrat/:id')

    return (
        <div className="rootDiv">
            <Switch>
                <Route path="/pdf/:id">
                    <StudentsSuperPro group={groupPDF} trans={trans}/>
                </Route>
                <Route path="/ohjauskerrat/:id">
                    <SuperOccasion user={user} id={occasionMatch} trans={trans} textFieldSizes={textFieldSizes} />
                </Route>
                <Route path="/asetukset">
                    <UserSettings user={user} groups={groups} trans={trans} textFieldSizes={textFieldSizes}></UserSettings>
                </Route>
                <Route path="/muokatutkortit">
                    <EditedPage user={user} editedOccasions={editedOccasions} trans={trans}></EditedPage>
                </Route>
                <Route path="/yhteenveto">
                    <GroupOverviewStatsView/>
                </Route>
                <Route path="/pienryhmat/:id">
                    <Group group={group} trans={trans} />
                </Route>
                <Route path="/special">
                    <Special trans={trans}/>
                </Route>
                <Route path="/tietosuoja">
                    {user.language === 'fi' ? <PrivacyPolicy /> : <PrivacyPolicyEN />}
                </Route>
                <Route path="/manuaalit">
                    <ManuaalitPage user={user} trans={trans}/>
                </Route>
                <Route path="/oppilaat">
                    <Loading loading={loading}></Loading>
                    <StudentView groups={groups} user={user} trans={trans} allSciences={allSciences} handleGroups={handleGroups} showScience={showScience} handleSubGroups={handleSubGroups} subGroup={subGroup}></StudentView>
                </Route>
                <Route path="/ilmoitukset">
                    <IlmoitusTaulu user={user} trans={trans} ></IlmoitusTaulu>
                </Route>
                <Route path="/">
                    <Loading loading={loading}></Loading>
                    <Groups groups={groups} allSciences={allSciences} user={user} trans={trans} handleGroups={handleGroups} showScience={showScience} handleSubGroups={handleSubGroups} subGroup={subGroup} />
                </Route>
            </Switch>
        </div>
    )
}
const mapDispatchToProps = {
    getSuperGroups,
    getOtherGroups,
    getAnnouncementsRedux
}
const mapStateToProps = (state) => {
    return {
        supergroups: state.supergroups,
        othergroups: state.othergroups,
    }
}
const connectedSuperUserPage = connect(mapStateToProps, mapDispatchToProps)(SuperUserPage)
export default connectedSuperUserPage
