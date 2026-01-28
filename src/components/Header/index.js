import {withRouter, Link} from 'react-router-dom'
import Cookies from 'js-cookie'

import {IoSunnyOutline, IoMoon} from 'react-icons/io5'

import {MobileNavItemsPopup, LogoutBtnSm, LogoutBtnLg} from '../Popups'
import {MobileNav, NavIconButton} from '../styledComponents'
import NxtWatchContext from '../../context/NxtWatchContext'

import './index.css'

const Header = props => {
  const LogoutHandler = () => {
    Cookies.remove('jwt_token')
    const {history} = props
    history.replace('/login')
  }

  return (
    <NxtWatchContext.Consumer>
      {value => {
        const {lightTheme, setTheme} = value
        return (
          <MobileNav lightTheme={lightTheme}>
            <Link to="/">
              <img
                className="nav-logo"
                src={
                  lightTheme
                    ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'
                    : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
                }
                alt="website logo"
              />
            </Link>
            <div className="nav-items">
              <NavIconButton
                lightTheme={lightTheme}
                onClick={setTheme}
                type="button"
                data-testid="theme"
              >
                {lightTheme ? <IoMoon /> : <IoSunnyOutline />}
              </NavIconButton>
              <div className="mobile-nav-items">
                <MobileNavItemsPopup lightTheme={lightTheme} />
                <LogoutBtnSm
                  lightTheme={lightTheme}
                  LogoutHandler={LogoutHandler}
                />
              </div>
              <div className="medium-nav-items">
                <img
                  className="profile"
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-profile-img.png"
                  alt="profile"
                />
                <LogoutBtnLg
                  lightTheme={lightTheme}
                  LogoutHandler={LogoutHandler}
                />
              </div>
            </div>
          </MobileNav>
        )
      }}
    </NxtWatchContext.Consumer>
  )
}

export default withRouter(Header)
