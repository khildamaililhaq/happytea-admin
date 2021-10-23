import { Switch, Route, Redirect } from 'react-router-dom'
import path from '@config/path'
import Auth from '@screens/Auth'
import NotFound from '@screens/NotFound'
import loadable from '@loadable/component'
import useAuth from '@lib/auth/useAuth'
import pMinDelay from 'p-min-delay'
import Spinner from '@components/Spinner'

const SecuredScreens = loadable(() =>
  pMinDelay(import(/* webpackPrefetch: true */ '@screens/SecuredScreens'), 600)
)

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
        {!isLoggedIn ? <Auth /> : <Redirect to={path.securedRoot} />}
      </Route>
      {/*  */}
      <Route path={path.securedRoot}>
        {isLoggedIn ? <SecuredScreens fallback={<Spinner />} /> : <Redirect to={path.login} />}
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
