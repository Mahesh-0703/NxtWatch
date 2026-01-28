import {Component} from 'react'

import Loader from 'react-loader-spinner'
import Cookies from 'js-cookie'

import {SiYoutubegaming} from 'react-icons/si'

import Header from '../Header'
import {MainSection, EveryPageBanner, IconContBanner} from '../styledComponents'
import NxtWatchContext from '../../context/NxtWatchContext'
import Sidebar from '../Sidebar'
import GamingItem from '../GamingItem'

import './index.css'

const apiConstants = {
  isLoading: 'LOADING',
  success: 'SUCCESS',
  failure: 'FAILURE',
  initial: 'INITIAL',
}

class Gaming extends Component {
  state = {apiStatus: apiConstants.initial, gamingData: []}

  componentDidMount = () => {
    if (this.setActiveRoute) {
      this.setActiveRoute('GAMING')
    }
    this.FetchApiDetails()
  }

  FetchApiDetails = async () => {
    this.setState({apiStatus: apiConstants.isLoading})
    const url = 'https://apis.ccbp.in/videos/gaming'
    const token = Cookies.get('jwt_token')
    const options = {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    }
    try {
      const response = await fetch(url, options)
      if (response.ok) {
        const data = await response.json()
        const convData = data.videos.map(item => ({
          id: item.id,
          title: item.title,
          thumbnailUrl: item.thumbnail_url,
          viewCount: item.view_count,
        }))
        this.setState({apiStatus: apiConstants.success, gamingData: convData})
      } else {
        this.setState({apiStatus: apiConstants.failure})
      }
    } catch (err) {
      console.log(err)
    }
  }

  LoadingView = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#3b82f6" height="50" width="50" />
    </div>
  )

  FailureView = lightTheme => (
    <div className="failure-container">
      <img
        src={
          lightTheme
            ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png'
            : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-dark-theme-img.png'
        }
        alt="failure view"
      />
      <h1>Oops! Something Went Wrong</h1>
      <p>
        We are having some trouble to complete your request. Please try again.
      </p>
      <button
        type="button"
        className="retry-btn"
        onClick={this.FetchApiDetails}
      >
        Retry
      </button>
    </div>
  )

  SuccessView = lightTheme => {
    const {gamingData} = this.state
    return (
      <>
        <EveryPageBanner data-testid="banner" lightTheme={lightTheme}>
          <IconContBanner lightTheme={lightTheme}>
            <SiYoutubegaming />
          </IconContBanner>
          <h1>Gaming</h1>
        </EveryPageBanner>
        <ul className="gaming-videos-cont">
          {gamingData.map(item => (
            <GamingItem key={item.id} details={item} />
          ))}
        </ul>
      </>
    )
  }

  RenderThings = lightTheme => {
    const {apiStatus, videosData} = this.state
    console.log(apiStatus, videosData)
    switch (apiStatus) {
      case apiConstants.isLoading:
        return this.LoadingView()
      case apiConstants.failure:
        return this.FailureView(lightTheme)
      case apiConstants.success:
        return this.SuccessView(lightTheme)
      default:
        return null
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
                <MainSection data-testid="gaming" lightTheme={lightTheme}>
                  {this.RenderThings(lightTheme)}
                </MainSection>
              )
            }}
          </NxtWatchContext.Consumer>
        </div>
      </>
    )
  }
}

export default Gaming
