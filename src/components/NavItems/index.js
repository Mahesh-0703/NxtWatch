import {Link} from 'react-router-dom'
import {IoMdHome} from 'react-icons/io'
import {HiFire} from 'react-icons/hi'
import {SiYoutubegaming} from 'react-icons/si'
import {RiPlayListAddLine} from 'react-icons/ri'

import {NavItem, IconWrapper} from '../styledComponents'
import NxtWatchContext from '../../context/NxtWatchContext'

import './index.css'

const routes = {
  homeRoute: 'HOME',
  trendingRoute: 'TRENDING',
  gamingRoute: 'GAMING',
  savedVideosRoute: 'SAVEDVIDEOS',
}

const NavItems = () => (
  <NxtWatchContext.Consumer>
    {value => {
      const {lightTheme, setActiveRoute, activeRoute} = value
      const HandleRoute = route => {
        setActiveRoute(route)
      }
      return (
        <ul className="nav-items-list">
          <NavItem
            active={activeRoute === routes.homeRoute}
            lightTheme={lightTheme}
            onClick={() => HandleRoute(routes.homeRoute)}
          >
            <Link className="nav-link" to="/">
              <IconWrapper active={activeRoute === routes.homeRoute}>
                <IoMdHome />
              </IconWrapper>
              Home
            </Link>
          </NavItem>
          <NavItem
            active={activeRoute === routes.trendingRoute}
            lightTheme={lightTheme}
            onClick={() => HandleRoute(routes.trendingRoute)}
          >
            <Link className="nav-link" to="/trending">
              <IconWrapper active={activeRoute === routes.trendingRoute}>
                <HiFire />
              </IconWrapper>
              Trending
            </Link>
          </NavItem>
          <NavItem
            active={activeRoute === routes.gamingRoute}
            lightTheme={lightTheme}
            onClick={() => HandleRoute(routes.gamingRoute)}
          >
            <Link className="nav-link" to="/gaming">
              <IconWrapper active={activeRoute === routes.gamingRoute}>
                <SiYoutubegaming />
              </IconWrapper>
              Gaming
            </Link>
          </NavItem>
          <NavItem
            active={activeRoute === routes.savedVideosRoute}
            lightTheme={lightTheme}
            onClick={() => HandleRoute(routes.savedVideosRoute)}
          >
            <Link className="nav-link" to="/saved-videos">
              <IconWrapper active={activeRoute === routes.savedVideosRoute}>
                <RiPlayListAddLine />
              </IconWrapper>
              Saved videos
            </Link>
          </NavItem>
        </ul>
      )
    }}
  </NxtWatchContext.Consumer>
)

export default NavItems
