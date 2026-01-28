import {Component} from 'react'

import Cookies from 'js-cookie'

import './index.css'

import NxtWatchContext from '../../context/NxtWatchContext'
import {
  LoginPageDiv,
  LoginCard,
  InputField,
  LoginBtn,
} from '../styledComponents'

class Login extends Component {
  state = {showPassword: false, username: '', password: '', errorMsg: ''}

  SuccessApiRequest = data => {
    const {history} = this.props
    console.log(data)
    Cookies.set('jwt_token', data, {expires: 1})
    history.replace('/')
  }

  HandleShowPassword = () => {
    this.setState(prev => ({showPassword: !prev.showPassword}))
  }

  HandleUsername = event => {
    this.setState({username: event.target.value})
  }

  HandlePassword = event => {
    this.setState({password: event.target.value})
  }

  HandleSubmission = async event => {
    event.preventDefault()
    const {username, password} = this.state
    const requestData = {
      username,
      password,
    }
    const url = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(requestData),
    }
    try {
      const response = await fetch(url, options)
      const data = await response.json()
      if (response.ok) {
        this.SuccessApiRequest(data.jwt_token)
      } else {
        this.setState({errorMsg: data.error_msg})
      }
    } catch (err) {
      console.log(err)
    }
  }

  render() {
    const {history} = this.props
    const token = Cookies.get('jwt_token')
    if (token) {
      history.replace('/')
    }
    return (
      <NxtWatchContext.Consumer>
        {value => {
          const {lightTheme} = value
          const {showPassword, username, password, errorMsg} = this.state
          return (
            <LoginPageDiv lightTheme={lightTheme}>
              <LoginCard lightTheme={lightTheme}>
                <div className="logo-cont">
                  <img
                    src={
                      lightTheme
                        ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'
                        : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
                    }
                    alt="website logo"
                  />
                </div>
                <form
                  className="login-cont-form"
                  onSubmit={this.HandleSubmission}
                >
                  <label htmlFor="username">USERNAME</label>
                  <InputField
                    lightTheme={lightTheme}
                    id="username"
                    type="text"
                    placeholder="Username"
                    onChange={this.HandleUsername}
                    value={username}
                  />
                  <label htmlFor="password">PASSWORD</label>
                  <InputField
                    lightTheme={lightTheme}
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Password"
                    onChange={this.HandlePassword}
                    value={password}
                  />
                  <div className="checkbox-cont">
                    <input
                      id="showPassword"
                      onChange={this.HandleShowPassword}
                      type="checkbox"
                    />
                    <label htmlFor="showPassword">Show Password</label>
                  </div>
                  <LoginBtn type="submit">Login</LoginBtn>

                  {errorMsg.length > 0 && (
                    <p className="error-msg">*{errorMsg}</p>
                  )}
                </form>
              </LoginCard>
            </LoginPageDiv>
          )
        }}
      </NxtWatchContext.Consumer>
    )
  }
}

export default Login
