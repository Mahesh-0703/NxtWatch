import {Component} from 'react'

import {RiPlayListAddLine} from 'react-icons/ri'

import SuccessVideos from '../SuccessVideos'

import Header from '../Header'
import {MainSection} from '../styledComponents'
import NxtWatchContext from '../../context/NxtWatchContext'
import Sidebar from '../Sidebar'

import './index.css'

const NoSavedVideos = () => (
  <div className="no-saved-videos-cont">
    <img
      src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-saved-videos-img.png"
      alt="no saved videos"
    />
    <h1>No Saved Videos Found</h1>
    <p className="no-saved-videos-desc">
      You can save your videos while watching them
    </p>
  </div>
)

class SavedVideos extends Component {
  componentDidMount = () => {
    if (this.setActiveRoute) {
      this.setActiveRoute('SAVEDVIDEOS')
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
              const {lightTheme, savedVideos, setActiveRoute} = value
              this.setActiveRoute = setActiveRoute
              return (
                <MainSection data-testid="savedVideos" lightTheme={lightTheme}>
                  {savedVideos.length > 0 ? (
                    <SuccessVideos
                      savedVideos={savedVideos}
                      lightTheme={lightTheme}
                      IconComponent={<RiPlayListAddLine />}
                      text="Saved Videos"
                    />
                  ) : (
                    <NoSavedVideos />
                  )}
                </MainSection>
              )
            }}
          </NxtWatchContext.Consumer>
        </div>
      </>
    )
  }
}

export default SavedVideos
