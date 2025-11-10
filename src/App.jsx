import { useState, useEffect } from 'react'
import { Switch, Route, useHistory, Redirect, useLocation, useRouteMatch } from 'react-router-dom'
import { useAlert } from 'react-alert'
import "bootstrap/dist/css/bootstrap.css";
import loginService from './services/login'
import storage from './utils/storage'
import userService from './services/user'
import Login from './components/Login'
import NavBar from './components/NavBar'
import AdminPage from './components/admin/AdminPage'
import SuperUserPage from './components/superuser/SuperUserPage'
import { connect, useDispatch } from 'react-redux'
//import { translator } from './utils/languages';
import { translator2 } from './utils/languages';
import UserPage from './components/prouser/UserPage';
import { findOccasionToAutosave, getProRoles, handleScroll, throttle } from './utils/functions';
import PalauteEN from './components/PalauteEN';
import Palaute from './components/Palaute';
import { updateCardRedux } from './reducers/groupReducer';
//import { loadTranslations } from './utils/languages';
//import { logDOM } from '@testing-library/react';
const App = (group) => {
  const [user, setUser] = useState(null)
  const [, userOnPage] = useState(true)  // used for refreshing components when user returns from tabbing and keeping time accurate
  const [trans, setTranslator] = useState(user ? user.language : 'fi') //default language is Finnish
  //const trans = translator(user ? user.language : 'fi') // default language is Finnish
  const { pathname } = useLocation()
  const alert = useAlert()
  const history = useHistory()
  const dispatch = useDispatch()
  //const trans = await translator2(user ? user.language : 'fi')
  let time = storage.tokenTime()
  const TIMEOUT = 2500
  const textFieldSizes = {
    headers: 50,
    maxTopicCount: 30,
    smallTextfield: 500,
    mediumTextfield: 3000,
    largeTextfield: 5000
  }

  useEffect(() => {
    const loadTranslations = async () => {
    const translatorFn = await translator2(user ? user.language : 'fi'); 
    setTranslator(() => translatorFn);
  };

  loadTranslations();
}, [user]);

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  useEffect(() => {
    const user = storage.loadUser()
    setUser(user)
    //detect user tabbing and refresh components when returns
    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState === 'visible') {
        userOnPage(true)
      } else {
        userOnPage(false)
      }
    })
    window.addEventListener('scroll', throttle(() => handleScroll(), 100))
  }, [])
  


  // changes to users current preferred language
  const langHandler = async (lang) => {
    const newUser = {
      ...user,
      language: lang
    }
      storage.saveUser(newUser)
      setUser(newUser)
      await userService.changeLanguage(lang)
  }

    const handleLogin = async (event, username, password) => {
        event.preventDefault()
        try {
            const user = await loginService.login({
                username, password
            })
            storage.saveUser(user)
            setUser(user)
            alert.show(`${trans['Tervetuloa']} ${user?.name}!`, { type: "success", timeout: TIMEOUT })
        } catch (exception) {            
            alert.show(exception?.response?.data?.error, { type: "error", timeout: 1700 })
        }
    }

  // refresh user token
  const handleRefresh = async () => {
    try {
      const user = await userService.refresh()
      storage.saveUser(user)
      setUser(user)
      alert.show(`${trans['istuntopaivitetty']}!`, { type: "success", timeout: TIMEOUT })
    } catch (exception) {
      alert.show(exception?.response?.data?.error, { type: "error", timeout: TIMEOUT })
    }
  }

  const handleLogout = (autosave) => {
    if (autosave) {
      const occ = findOccasionToAutosave(group?.group?.occasions)
      if (occ) {
        dispatch(updateCardRedux(occ))
      }
    }
    setUser(null)
    dispatch({ type: 'LOGGED_OUT' }) // clears redux via rootreducer
    storage.logoutUser()
    sessionStorage.clear()
    history.push("/login")
  }

  const role = user?.role
  const basicUser = getProRoles().includes(role)
  const palauteMatch = useRouteMatch("/palaute/:id")
  const special = user?.special

  const isPalaute = pathname.startsWith('/palaute')
  if (isPalaute) {
    return (
      <div>
        <Switch>
          <Route exact path="/palaute/:id" >
            {role === "pro" ? <Palaute match={palauteMatch} /> : <PalauteEN match={palauteMatch} />}
          </Route>
        </Switch>
      </div>
    )
  } 
  else if (!user || time === 0) {
    const tologin = !user || time === 0

    return (
      <div>
        {tologin && <Redirect to="/login"></Redirect>}
        <Switch>
          <Route path="/login">
            <Login handleLogin={handleLogin} />
          </Route>
        </Switch>
      </div>
    )
  }

  else if (user.logins === 1)
    {
      return (
        <div className="minwidth">
          {<Redirect to="/asetukset"></Redirect>}
          <NavBar tokenTime={time} user={user} handleRefresh={handleRefresh} handleLogout={handleLogout} langHandler={langHandler} trans={trans} />
          {basicUser && <UserPage user={user} trans={trans} textFieldSizes={textFieldSizes} ></UserPage>}
          {role === 'superpro' && <SuperUserPage user={user} trans={trans} textFieldSizes={textFieldSizes} ></SuperUserPage>}
          {role === 'admin' && <AdminPage user={user} trans={trans} textFieldSizes={textFieldSizes} />}
        </div>
      )
    }

  else {

    return (
      <div className="minwidth">
        {<Redirect to="/"></Redirect>}
        <NavBar tokenTime={time} user={user} handleRefresh={handleRefresh} handleLogout={handleLogout} langHandler={langHandler} trans={trans} />
        {basicUser && <UserPage user={user} trans={trans} textFieldSizes={textFieldSizes} ></UserPage>}
        {role === 'superpro' && <SuperUserPage user={user} trans={trans} textFieldSizes={textFieldSizes} ></SuperUserPage>}
        {role === 'admin' && <AdminPage user={user} trans={trans} textFieldSizes={textFieldSizes} />}

      </div>
    )
  }
}

const mapDispatchToProps = {
  updateCardRedux,
}
const mapStateToProps = (state) => {
  return {
    group: state.group,
  }
}
const connectedApp = connect(mapStateToProps, mapDispatchToProps)(App)
export default connectedApp
