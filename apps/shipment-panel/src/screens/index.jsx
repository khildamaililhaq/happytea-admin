import { Switch, Route, Redirect } from 'react-router-dom'
import path from '@config/path'
import Auth from '@screens/Auth'
import NotFound from '@screens/NotFound'
// import loadable from '@loadable/component'
import useAuth from '@lib/auth/useAuth'
import SecuredScreens from '@screens/SecuredScreens'
// const SecuredScreens = loadable(() => import('@screens/SecuredScreens'))

function Screens() {
  const { isLoggedIn } = useAuth()
  return (
    <Switch>
      {/*  */}
      <Route path={path.root} exact>
        <Redirect to={path.login} />
      </Route>
      {/*  */}
      <Route path={path.authRoot}>
        {!isLoggedIn ? <Auth /> : <Redirect to={path.dashboard} />}
      </Route>
      {/*  */}
      <Route path={path.securedRoot}>
        {isLoggedIn ? <SecuredScreens /> : <Redirect to={path.login} />}
      </Route>
      {/*  */}
      <Route component={NotFound} path={path.error404} />
      {/*  */}
      <Route path="*">
        <Redirect to={path.error404} />
      </Route>
    </Switch>
  )
}

export default Screens
