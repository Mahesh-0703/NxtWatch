import {Component} from 'react'
import {Switch, Route, Redirect} from 'react-router-dom'

import Login from './components/Login'
import Home from './components/Home'
import NxtWatchContext from './context/NxtWatchContext'
import ProtectedRoute from './components/ProtectedRoute'
import NotFound from './components/NotFound'
import VideoPage from './components/VideoPage'
import SavedVideos from './components/SavedVideos'
import Trending from './components/Trending'
import Gaming from './components/Gaming'

import './App.css'

class App extends Component {
  state = {lightTheme: true, savedVideos: [], activeRoute: 'HOME'}

  setTheme = () => {
    this.setState(prevState => ({lightTheme: !prevState.lightTheme}))
  }

  setActiveRoute = route => {
    this.setState({activeRoute: route})
  }

  setSavedVideos = (video, add) => {
    if (add) {
      this.setState(prevState => ({
        savedVideos: [...prevState.savedVideos, video],
      }))
    } else {
      this.setState(prevState => ({
        savedVideos: prevState.savedVideos.filter(item => item.id !== video.id),
      }))
    }
  }

  render() {
    const {lightTheme, savedVideos, activeRoute} = this.state
    console.log(savedVideos)
    return (
      <NxtWatchContext.Provider
        value={{
          lightTheme,
          savedVideos,
          activeRoute,
          setSavedVideos: this.setSavedVideos,
          setTheme: this.setTheme,
          setActiveRoute: this.setActiveRoute,
        }}
      >
        <Switch>
          <Route exact path="/login" component={Login} />
          <ProtectedRoute exact path="/" component={Home} />
          <ProtectedRoute exact path="/trending" component={Trending} />
          <ProtectedRoute exact path="/videos/:id" component={VideoPage} />
          <ProtectedRoute exact path="/saved-videos" component={SavedVideos} />
          <ProtectedRoute exact path="/gaming" component={Gaming} />
          <Route exact path="/not-found" component={NotFound} />
          <Redirect to="/not-found" />
        </Switch>
      </NxtWatchContext.Provider>
    )
  }
}

export default App
