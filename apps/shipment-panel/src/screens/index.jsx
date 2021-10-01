/* eslint-disable no-unused-vars */
import { Switch, Route, BrowserRouter, Redirect } from 'react-router-dom'
import path from '@config/path'
import Login from '@screens/Login'
import SecuredScreens from '@screens/SecuredScreens'

function Screens() {
  const is_logged_in = true
  return (
    <BrowserRouter>
      <Switch>
        <Route path="/" exact>
          <Redirect to={path.login} />
        </Route>
        <Route component={Login} path={path.login} />
        <Route path="/s/">
          {is_logged_in ? <SecuredScreens /> : <Redirect to={path.login} />}
        </Route>
      </Switch>
    </BrowserRouter>
  )
}

export default Screens
