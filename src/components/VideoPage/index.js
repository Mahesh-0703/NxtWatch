import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import ReactPlayer from 'react-player'
import {formatDistanceToNowStrict} from 'date-fns'
import {BiLike, BiDislike} from 'react-icons/bi'
import {RiPlayListAddLine} from 'react-icons/ri'

import Header from '../Header'
import {MainSection, VideoPageButton} from '../styledComponents'
import NxtWatchContext from '../../context/NxtWatchContext'
import Sidebar from '../Sidebar'

import './index.css'

const apiConstants = {
  isLoading: 'LOADING',
  success: 'SUCCESS',
  failure: 'FAILURE',
  initial: 'INITIAL',
}

class VideoPage extends Component {
  state = {
    apiStatus: apiConstants.initial,
    videosData: {},
    liked: false,
    disliked: false,
    saved: false,
  }

  LikeHandler = () => {
    this.setState(prev => {
      if (prev.liked) {
        return {liked: false}
      }
      return {liked: true, disliked: false}
    })
  }

  DislikeHandler = () => {
    this.setState(prev => {
      if (prev.disliked) {
        return {disliked: false}
      }
      return {disliked: true, liked: false}
    })
  }

  SavedHandler = () => {
    const {videosData, saved} = this.state
    this.setState(
      prev => ({saved: !prev.saved}),
      () => this.setSavedVideos(videosData, !saved),
    )
  }

  SuccessView = () => {
    const {videosData} = this.state
    const {
      title,
      videoUrl,
      channel,
      viewCount,
      description,
      publishedAt,
    } = videosData
    const {name, profileImageUrl, subscriberCount} = channel
    const {liked, disliked, saved} = this.state
    return (
      <div className="video-container">
        <div className="responsive-container">
          <ReactPlayer height="100%" width="100%" url={videoUrl} />
        </div>
        <div className="video-feed-details">
          <p className="video-page-title">{title}</p>
          <div className="view-lds-cont">
            <p className="video-page-views-date">
              {viewCount} views <span>.</span>{' '}
              {formatDistanceToNowStrict(new Date(publishedAt), {
                addSuffix: true,
              })}
            </p>
            <div className="lds-cont">
              <VideoPageButton
                active={liked}
                onClick={this.LikeHandler}
                type="button"
              >
                <BiLike />
                Like
              </VideoPageButton>
              <VideoPageButton
                active={disliked}
                onClick={this.DislikeHandler}
                type="button"
              >
                <BiDislike />
                Dislike
              </VideoPageButton>
              <VideoPageButton
                active={saved}
                onClick={this.SavedHandler}
                type="button"
              >
                <RiPlayListAddLine />
                {saved ? 'saved' : 'save'}
              </VideoPageButton>
            </div>
          </div>
          <hr className="hr-line" />
          <div className="channel-cont">
            <img src={profileImageUrl} alt="channel logo" />
            <div>
              <p>{name}</p>
              <p className="subs-count">{subscriberCount} subscribers</p>
            </div>
          </div>
          <p className="description-video-page">{description}</p>
        </div>
      </div>
    )
  }

  componentDidMount = () => {
    if (this.setActiveRoute) {
      this.setActiveRoute('')
    }
    this.fetchApiDetails()
  }

  fetchApiDetails = async () => {
    this.setState({apiStatus: apiConstants.isLoading})
    const {match} = this.props
    const {params} = match
    const {id} = params
    const url = `https://apis.ccbp.in/videos/${id}`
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
        const item = data.video_details
        const convData = {
          id: item.id,
          title: item.title,
          videoUrl: item.video_url,
          thumbnailUrl: item.thumbnail_url,
          channel: {
            name: item.channel.name,
            profileImageUrl: item.channel.profile_image_url,
            subscriberCount: item.channel.subscriber_count,
          },
          viewCount: item.view_count,
          publishedAt: item.published_at,
          description: item.description,
        }
        if (this.savedVideos) {
          this.setState({
            saved: this.savedVideos.some(i => i.id === convData.id),
          })
        }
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
        onClick={this.fetchApiDetails}
      >
        Retry
      </button>
    </div>
  )

  RenderThings = lightTheme => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiConstants.success:
        return this.SuccessView()
      case apiConstants.failure:
        return this.FailureView(lightTheme)
      case apiConstants.isLoading:
        return this.LoadingView()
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
              const {
                lightTheme,
                setActiveRoute,
                savedVideos,
                setSavedVideos,
              } = value
              this.setActiveRoute = setActiveRoute
              this.setSavedVideos = setSavedVideos
              this.savedVideos = savedVideos
              return (
                <MainSection
                  data-testid="videoItemDetails"
                  lightTheme={lightTheme}
                >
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

export default VideoPage
