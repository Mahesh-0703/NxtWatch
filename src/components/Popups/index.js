import Popup from 'reactjs-popup'

import {GiHamburgerMenu} from 'react-icons/gi'
import {FiLogOut} from 'react-icons/fi'
import {IoCloseSharp} from 'react-icons/io5'
import {
  NavIconButton,
  MobileNavCont,
  LogoutCont,
  NavLogoutBtn,
} from '../styledComponents'

import NavItems from '../NavItems'

import './index.css'

export const MobileNavItemsPopup = props => {
  const {lightTheme} = props

  return (
    <div className="popup-container">
      <Popup
        modal
        trigger={
          <NavIconButton lightTheme={lightTheme} type="button">
            <GiHamburgerMenu />
          </NavIconButton>
        }
      >
        {close => (
          <>
            <MobileNavCont lightTheme={lightTheme}>
              <div className="popup-cancel-cont">
                <button
                  type="button"
                  className="trigger-button"
                  onClick={() => close()}
                >
                  <IoCloseSharp />
                </button>
              </div>
              <div className="popup-nav-cont">
                <NavItems />
              </div>
            </MobileNavCont>
          </>
        )}
      </Popup>
    </div>
  )
}

export const LogoutBtnSm = props => {
  const {lightTheme, LogoutHandler} = props

  return (
    <div className="popup-container">
      <Popup
        modal
        trigger={
          <NavIconButton lightTheme={lightTheme} type="button">
            <FiLogOut />
          </NavIconButton>
        }
      >
        {close => (
          <>
            <div className="logout-container">
              <LogoutCont lightTheme={lightTheme}>
                <p className="logout-head">Are you sure, you want to logout</p>
                <div className="btn-cont">
                  <button
                    className="cancel-btn"
                    onClick={() => close()}
                    type="button"
                  >
                    Cancel
                  </button>
                  <button
                    className="confirm-btn"
                    onClick={LogoutHandler}
                    type="button"
                  >
                    Confirm
                  </button>
                </div>
              </LogoutCont>
            </div>
          </>
        )}
      </Popup>
    </div>
  )
}

export const LogoutBtnLg = props => {
  const {lightTheme, LogoutHandler} = props

  return (
    <div className="popup-container">
      <Popup
        modal
        trigger={
          <NavLogoutBtn
            lightTheme={lightTheme}
            onClick={LogoutHandler}
            type="button"
          >
            Logout
          </NavLogoutBtn>
        }
      >
        {close => (
          <>
            <div className="logout-container">
              <LogoutCont lightTheme={lightTheme}>
                <p className="logout-head">Are you sure, you want to logout</p>
                <div className="btn-cont">
                  <button
                    className="cancel-btn"
                    onClick={() => close()}
                    type="button"
                  >
                    Cancel
                  </button>
                  <button
                    className="confirm-btn"
                    onClick={LogoutHandler}
                    type="button"
                  >
                    Confirm
                  </button>
                </div>
              </LogoutCont>
            </div>
          </>
        )}
      </Popup>
    </div>
  )
}
