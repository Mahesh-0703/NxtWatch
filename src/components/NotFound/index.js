import {Component} from 'react'

import Header from '../Header'
import {MainSection} from '../styledComponents'
import NxtWatchContext from '../../context/NxtWatchContext'
import Sidebar from '../Sidebar'

import './index.css'

class NotFound extends Component {
  componentDidMount = () => {
    if (this.setActiveRoute) {
      this.setActiveRoute('')
    }
  }

  render() {
    return (
      <>
        <Header />
        <div className="main-section">
          <Sidebar />

          <NxtWatchContext.Consumer>
            {value => {
              const {lightTheme, setActiveRoute} = value
              this.setActiveRoute = setActiveRoute
              return (
                <MainSection lightTheme={lightTheme}>
                  <div className="not-found-main-cont">
                    <img
                      src={
                        lightTheme
                          ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-light-theme-img.png'
                          : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-dark-theme-img.png'
                      }
                      alt="not found"
                    />
                    <h1>Page Not Found</h1>
                    <p>
                      We are sorry, the page you requested could not be found.
                    </p>
                  </div>
                </MainSection>
              )
            }}
          </NxtWatchContext.Consumer>
        </div>
      </>
    )
  }
}

export default NotFound
