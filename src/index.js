import React from 'react'
import ReactDOM from 'react-dom'
import App from './App'
// import { BrowserRouter as Router } from 'react-router-dom'
import { HashRouter as Router } from 'react-router-dom'

import "react-datepicker/dist/react-datepicker.css"
import { transitions, positions, Provider as AlertProvider } from 'react-alert'
import AlertTemplate from 'react-alert-template-basic'
import reduxstore from './reduxstore'
import { Provider } from 'react-redux'

import "./App.css"

const options = {
  position: positions.TOP_CENTER,
  timeout: 5000,
  offset: '70px',
  transition: transitions.SCALE
}

ReactDOM.render(
  <Router basename="/" hashType="slash">
    <AlertProvider template={AlertTemplate} {...options}>
      <Provider store={reduxstore}>
        <App />
      </Provider>
    </AlertProvider>
  </Router>
  , document.getElementById('root'))


