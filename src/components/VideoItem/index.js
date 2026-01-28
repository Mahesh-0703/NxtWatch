import {Link} from 'react-router-dom'
import {formatDistanceToNowStrict} from 'date-fns'
import './index.css'

const VideoItem = props => {
  const {details} = props
  const {id, title, thumbnailUrl, channel, viewCount, publishedAt} = details
  const {name, profileImageUrl} = channel

  return (
    <li className="video-item">
      <Link className="link-style" to={`/videos/${id}`}>
        <img className="thumbnail" src={thumbnailUrl} alt="video thumbnail" />
        <div className="video-description">
          <img src={profileImageUrl} alt="channel logo" />
          <div className="actual-details">
            <p className="title" data-testid="videoTitle">
              {title}
            </p>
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
      </Link>
    </li>
  )
}

export default VideoItem
