import NavItems from '../NavItems'
import {SidebarDiv} from '../styledComponents'
import NxtWatchContext from '../../context/NxtWatchContext'

import './index.css'

const Sidebar = () => (
  <NxtWatchContext.Consumer>
    {value => {
      const {lightTheme} = value
      return (
        <SidebarDiv lightTheme={lightTheme}>
          <NavItems />
          <div className="sidebar-bottom-section">
            <p className="contect">CONTACT US</p>
            <div className="sidebar-images-section">
              <img
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-facebook-logo-img.png"
                alt="facebook logo"
              />
              <img
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-twitter-logo-img.png"
                alt="twitter logo"
              />
              <img
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-linked-in-logo-img.png"
                alt="linked in logo"
              />
            </div>
            <p>Enjoy! Now to see your channels and recommendations!</p>
          </div>
        </SidebarDiv>
      )
    }}
  </NxtWatchContext.Consumer>
)

export default Sidebar
