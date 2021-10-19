import { Switch, Route, BrowserRouter, Redirect } from 'react-router-dom'
import path from '@config/path'
import Login from '@root/screens/Auth/Login'
import ForgotPassword from '@screens/Auth/ForgotPassword'
import NotFound from '@screens/NotFound'
import loadable from '@loadable/component'

const SecuredScreens = loadable(() => import('@screens/SecuredScreens'))

function Screens() {
  const is_logged_in = true
  return (
    <BrowserRouter>
      <Switch>
        <Route path={path.root} exact>
          <Redirect to={path.login} />
        </Route>
        <Route component={Login} path={path.login} />
        <Route component={ForgotPassword} path={path.forgotPassword} />
        <Route path={path.securedRoot}>
          {is_logged_in ? <SecuredScreens /> : <Redirect to={path.login} />}
        </Route>
        <Route component={NotFound} path={path.error404} />
        <Route path="*">
          <Redirect to={path.error404} />
        </Route>
      </Switch>
    </BrowserRouter>
  )
}

export default Screens
