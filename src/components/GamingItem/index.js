import {Link} from 'react-router-dom'

import './index.css'

const GamingItem = props => {
  const {details} = props
  const {id, title, viewCount, thumbnailUrl} = details
  return (
    <li className="game-item">
      <Link className="gaming-item" to={`/videos/${id}`}>
        <img src={thumbnailUrl} alt="video thumbnail" />
        <p className="game-title">{title}</p>
        <p className="gaming-count">{viewCount} Watching Worldwide</p>
      </Link>
    </li>
  )
}

export default GamingItem
