import { useState } from 'react'
import Logo from '../logo.png'
import {troubleshootingMessage} from '../utils/config'

const Login = ({ handleLogin }) => {
    const [password, setPassword] = useState('')
    const [username, setUsername] = useState('')
    const MAXTEXTFIELDLENGTH = 50
    let timeOutID

    const debounceLogin = (event, name, pass) => {
        event.preventDefault()
        clearTimeout(timeOutID)
        timeOutID = setTimeout(() => {
            handleLogin(event, name, pass)
        }, 1000);
    }
    return (
        <div className="container">
            <div id="logoDiv">
                <img src={Logo} alt="webisite logo" />
            </div>
            <div className="auth-wrapper mx-auto">
                <div className="auth-inner" style={{ padding: "30px 15px" }}>
                    <form>
                        <h3 style={{ textAlign: "center" }}>Login</h3>

                        <div className="form-group">
                            <label>Username</label>
                            <input type="username" className="form-control"
                                maxLength={MAXTEXTFIELDLENGTH}
                                placeholder="Username here"
                                autoComplete="on"
                                onChange={({ target }) => setUsername(target.value)} />
                        </div>

                        <div className="form-group">
                            <label>Password</label>
                            <input type="password" className="form-control"
                                maxLength={MAXTEXTFIELDLENGTH}
                                placeholder="Password here"
                                autoComplete="off"
                                onChange={({ target }) => setPassword(target.value)} />
                        </div>

                        <button type="submit" onClick={(event) => debounceLogin(event, username.toLowerCase(), password)} className="btn btn-primary btn-block">Login</button>
                        <div style={{ padding: 15, paddingBottom: 0 }}>
                            <p>{troubleshootingMessage}</p>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Login