import {formatDistanceToNowStrict} from 'date-fns'
import {Link} from 'react-router-dom'
import {EveryPageBanner, IconContBanner} from '../styledComponents'

const SavedVideoItem = props => {
  const {details} = props
  const {id, title, thumbnailUrl, channel, viewCount, publishedAt} = details
  const {name, profileImageUrl} = channel
  return (
    <li>
      <Link className="savedVideos-item" to={`/videos/${id}`}>
        <img
          className="saved-video-thumbnail"
          src={thumbnailUrl}
          alt="video thumbnail"
        />
        <div className="saved-vid-details">
          <div className="video-description">
            <img
              className="savedVideos-channel-logo"
              src={profileImageUrl}
              alt="channel logo"
            />
            <div className="actual-details">
              <p className="title">{title}</p>
              <div className="channel-video-details">
                <p className="sm-video-details" data-testid="channelName">
                  {name}
                </p>
                <div className="breaker">
                  <p className="sm-video-details" data-testid="viewCount">
                    <span className="bnoner dot">&bull;&nbsp; </span>
                    {viewCount} views
                  </p>

                  <p className="sm-video-details" data-testid="publishedAt">
                    <span className="dot">&nbsp;&bull;&nbsp; </span>
                    {formatDistanceToNowStrict(new Date(publishedAt), {
                      addSuffix: true,
                    })}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </li>
  )
}

const SuccessVideos = ({savedVideos, lightTheme, IconComponent, text}) => (
  <>
    <EveryPageBanner data-testid="banner" lightTheme={lightTheme}>
      <IconContBanner lightTheme={lightTheme}>{IconComponent}</IconContBanner>
      <h1>{text}</h1>
    </EveryPageBanner>
    <ul className="saved-videos-cont">
      {savedVideos.map(item => (
        <SavedVideoItem key={item.id} details={item} />
      ))}
    </ul>
  </>
)

export default SuccessVideos
