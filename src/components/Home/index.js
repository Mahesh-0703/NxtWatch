import {Component} from 'react'
import {IoCloseSharp, IoSearch} from 'react-icons/io5'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'

import Header from '../Header'
import Sidebar from '../Sidebar'
import VideoItem from '../VideoItem'
import NxtWatchContext from '../../context/NxtWatchContext'

import {
  MainSection,
  BannerCont,
  SearchCont,
  SearchSymbolCont,
} from '../styledComponents'

import './index.css'

const apiConstants = {
  isLoading: 'LOADING',
  success: 'SUCCESS',
  failure: 'FAILURE',
  initial: 'INITIAL',
}

class Home extends Component {
  state = {
    searchInput: '',
    bannerShow: true,
    apiStatus: apiConstants.initial,
    videosData: [],
  }

  componentDidMount = () => {
    if (this.setActiveRoute) {
      this.setActiveRoute('HOME')
    }
    this.FetchApiDetails()
  }

  SuccessView = () => {
    const {videosData} = this.state
    if (videosData.length > 0) {
      return (
        <ul className="all-videos-section">
          {videosData.map(item => (
            <VideoItem key={item.id} details={item} />
          ))}
        </ul>
      )
    }
    return (
      <div className="failure-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-search-results-img.png"
          alt="no videos"
        />
        <h1>No Search Results Found</h1>
        <p>Try different key words or remove search filter</p>
        <button
          type="button"
          className="retry-btn"
          onClick={this.FetchApiDetails}
          data-testid="searchButton"
        >
          Retry
        </button>
      </div>
    )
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
        data-testid="searchButton"
      >
        Retry
      </button>
    </div>
  )

  FetchApiDetails = async () => {
    const {searchInput} = this.state
    this.setState({apiStatus: apiConstants.isLoading})
    const url = `https://apis.ccbp.in/videos/all?search=${searchInput}`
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
        this.setState({apiStatus: apiConstants.success, videosData: convData})
      } else {
        this.setState({apiStatus: apiConstants.failure})
      }
    } catch (err) {
      console.log(err)
    }
  }

  BannerContainer = () => {
    const {bannerShow} = this.state
    const bannerShowHandler = () => {
      this.setState({bannerShow: false})
    }
    if (bannerShow) {
      return (
        <BannerCont data-testid="banner" bannerShow={bannerShow}>
          <div className="banner-cancel-cont">
            <button
              data-testid="close"
              onClick={bannerShowHandler}
              type="button"
            >
              <IoCloseSharp />
            </button>
          </div>
          <img
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
            alt="nxt watch logo"
            className="banner-web-logo"
          />
          <p className="banner-para">Buy Nxt Watch Premium</p>
          <p className="banner-para">prepaid plans with upi</p>
          <button className="get-now-btn" type="button">
            GET IT NOW
          </button>
        </BannerCont>
      )
    }
    return null
  }

  searchInputHandler = event => {
    this.setState({searchInput: event.target.value})
  }

  filterList = () => {
    this.FetchApiDetails()
  }

  enterHandler = event => {
    if (event.key === 'Enter') {
      this.FetchApiDetails()
    }
  }

  RenderMainThings = lightTheme => {
    const {apiStatus} = this.state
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
                <MainSection data-testid="home" lightTheme={lightTheme}>
                  {this.BannerContainer()}
                  <div className="search-container">
                    <SearchCont lightTheme={lightTheme}>
                      <input
                        className="search-cont-input"
                        placeholder="Search"
                        type="search"
                        onChange={this.searchInputHandler}
                        onKeyDown={this.enterHandler}
                      />
                      <SearchSymbolCont
                        type="button"
                        data-testid="searchButton"
                        onClick={this.filterList}
                        lightTheme={lightTheme}
                      >
                        <IoSearch />
                      </SearchSymbolCont>
                    </SearchCont>
                  </div>
                  {this.RenderMainThings(lightTheme)}
                </MainSection>
              )
            }}
          </NxtWatchContext.Consumer>
        </div>
      </>
    )
  }
}

export default Home
