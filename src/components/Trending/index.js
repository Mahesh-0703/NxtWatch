import {Component} from 'react'

import Loader from 'react-loader-spinner'
import Cookies from 'js-cookie'

import {HiFire} from 'react-icons/hi'

import Header from '../Header'
import {MainSection} from '../styledComponents'
import NxtWatchContext from '../../context/NxtWatchContext'
import Sidebar from '../Sidebar'
import SuccessVideos from '../SuccessVideos'

import './index.css'

const apiConstants = {
  isLoading: 'LOADING',
  success: 'SUCCESS',
  failure: 'FAILURE',
  initial: 'INITIAL',
}

class Trending extends Component {
  state = {apiStatus: apiConstants.initial, videosData: []}

  componentDidMount = () => {
    if (this.setActiveRoute) {
      this.setActiveRoute('TRENDING')
    }
    this.FetchApiDetails()
  }

  FetchApiDetails = async () => {
    this.setState({apiStatus: apiConstants.isLoading})
    const url = 'https://apis.ccbp.in/videos/trending'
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
          channel: {
            name: item.channel.name,
            profileImageUrl: item.channel.profile_image_url,
          },
          viewCount: item.view_count,
          publishedAt: item.published_at,
        }))
        console.log(convData)
        this.setState({apiStatus: apiConstants.success, videosData: convData})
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

  RenderThings = lightTheme => {
    const {apiStatus, videosData} = this.state
    console.log(apiStatus, videosData)
    switch (apiStatus) {
      case apiConstants.isLoading:
        return this.LoadingView()
      case apiConstants.failure:
        return this.FailureView(lightTheme)
      case apiConstants.success:
        return (
          <SuccessVideos
            savedVideos={videosData}
            lightTheme={lightTheme}
            IconComponent={<HiFire />}
            text="Trending"
          />
        )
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
                <MainSection data-testid="trending" lightTheme={lightTheme}>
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

export default Trending
