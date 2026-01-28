import styled from 'styled-components'

export const LoginPageDiv = styled.div`
  background-color: ${props => (props.lightTheme ? '#f9f9f9' : '#212121')};
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 20px;
`

export const LoginCard = styled.div`
  background-color: ${props => (props.lightTheme ? '#f8fafc' : '#0f0f0f')};
  color: ${props => (props.lightTheme ? '#000000' : '#ffffff')};
  font-family: Roboto;
  border-radius: 10px;
  padding: 20px;
  width: 400px;
  height: 450px;
  max-width: 90%;
  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1);
`

export const LoginBtn = styled.button`
  background-color: #3b82f6;
  color: #ffffff;
  font-weight: 500;
  font-family: Roboto;
  font-size: 1.1rem;
  border: none;
  border-radius: 5px;
  margin-top: 15px;
  margin-bottom: 15px;
  padding: 10px;
  cursor: pointer;
`

export const InputField = styled.input`
  outline: none;
  border: 1px solid #475569;
  background-color: transparent;
  padding: 10px;
  border-radius: 5px;
  color: ${props => (props.lightTheme ? '#000000' : '#ffffff')};
`

export const MobileNav = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  min-height: 10vh;
  background-color: ${props => (props.lightTheme ? '#ffffff' : '#212121')};
  color: ${props => (props.lightTheme ? '#000000' : '#ffffff')};
  padding-left: 10px;
  padding-right: 10px;
`

export const NavIconButton = styled.button`
  background-color: transparent;
  border: none;
  outline: none;
  color: ${props => (props.lightTheme ? '#000000' : '#ffffff')};
  font-size: 1.3rem;
  cursor: pointer;

  @media all and (min-width: 768px) {
    font-size: 1.5rem;
  }
`

export const NavLogoutBtn = styled.button`
  border: 2px solid ${props => (props.lightTheme ? '#3b82f6' : '#ffffff')};
  color: ${props => (props.lightTheme ? '#3b82f6' : '#ffffff')};
  background-color: transparent;
  outline: none;
  cursor: pointer;
  width: 100px;
  padding: 5px;
  border-radius: 5px;
  cursor: pointer;
  font-weight: bold;
`

export const SidebarDiv = styled.div`
  background-color: ${props => (props.lightTheme ? '#ffffff' : '#212121')};
  color: ${props => (props.lightTheme ? '#000000' : '#ffffff')};
  height: 90vh;
  width: 300px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  @media all and (max-width: 767px) {
    display: none;
  }
`

export const MainSection = styled.div`
  background-color: ${props => (props.lightTheme ? '#f9f9f9' : '#181818')};
  color: ${props => (props.lightTheme ? '#000000' : '#ffffff')};
  height: 90vh;
  width: 100%;
  overflow-y: auto;
`

export const NavItem = styled.li`
  color: ${props => (props.lightTheme ? '#000000' : '#ffffff')};
  text-decoration: none;
  font-size: 1.1rem;
  font-family: Roboto;
  font-weight: 500;
  background-color: ${props => {
    if (props.active) {
      return props.lightTheme ? '#f1f5f9' : '#383838'
    }
    return 'transparent'
  }};
  cursor: pointer;
  width: 100%;

  :hover {
    background-color: ${props =>
      props.lightTheme ? '#f1f5f990' : '#38383890'};
  }
`

export const IconWrapper = styled.div`
  color: ${props => (props.active ? '#ff0000' : 'inherit')};
  padding-left: 20px;
  cursor: pointer;

  @media all and (max-width: 767px) {
    padding-left: 30px;
  }
`

export const MobileNavCont = styled.div`
  background-color: ${props => (props.lightTheme ? '#ffffff' : '#212121')};
  color: ${props => (props.lightTheme ? '#000000' : '#ffffff')};
  min-height: 100vh;
  min-width: 100vw;
`

export const LogoutCont = styled.div`
  background-color: ${props => (props.lightTheme ? '#ffffff' : '#212121')};
  color: ${props => (props.lightTheme ? '#00306e' : '#ffffff')};
  border-radius: 10px;
  padding: 20px;
  text-align: center;
  max-width: 500px;
`

export const BannerCont = styled.div`
  display: ${props => (props.bannerShow ? 'block' : 'none')};
  background-image: url('https://assets.ccbp.in/frontend/react-js/nxt-watch-banner-bg.png');
  padding: 15px;
  background-size: cover;
  min-height: 180px;
  width: 100%;
`

export const SearchCont = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  border: 2px solid ${props => (props.lightTheme ? '#d3d3d3' : '#323132')};
  background-color: transparent;
  max-width: 500px;
`

export const SearchSymbolCont = styled.button`
  display: flex;
  outline: none;
  justify-content: center;
  align-items: center;
  background-color: ${props => (props.lightTheme ? '#f4f4f4' : '#303031')};
  color: ${props => (props.lightTheme ? '#d3d3d3' : '#565153')};
  border: none;
  border-left: 2px solid ${props => (props.lightTheme ? '#d3d3d3' : '#323132')};
  padding: 10px;
  width: 80px;
  cursor: pointer;
`

export const VideoPageButton = styled.button`
  border: none;
  outline: none;
  background-color: transparent;
  color: ${props => (props.active ? '#2563eb' : '#64748b')};
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 1rem;
  gap: 5px;
  font-weight: bold;
`

export const EveryPageBanner = styled.div`
  background-color: ${props => (props.lightTheme ? '#f1f1f1' : '#181818')};
  color: ${props => (props.lightTheme ? '#000000' : '#ffffff')};
  display: flex;
  align-items: center;
  padding: 10px;
  gap: 15px;
  font-size: 0.9rem;
`

export const IconContBanner = styled.div`
  background-color: ${props => (props.lightTheme ? '#e1e8f0' : '#000000')};
  width: 50px;
  height: 50px;
  color: #ff0000;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 1.3rem;
  font-weight: bold;
`
