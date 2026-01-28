import React from 'react'

const NxtWatchContext = React.createContext({
  activeRoute: 'HOME',
  lightTheme: true,
  savedVideos: [],
  setTheme: () => {},
  setSavedVideos: () => {},
  setActiveRoute: () => {},
})

export default NxtWatchContext
