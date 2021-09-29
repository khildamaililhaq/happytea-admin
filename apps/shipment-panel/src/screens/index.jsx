import { Switch, Route, BrowserRouter, Redirect } from 'react-router-dom'
import path from '@config/path'
import Login from '@screens/Login'

function Screens() {
  return (
    <BrowserRouter>
      <Switch>
        <Route path="/" exact>
          <Redirect to={path.login} />
        </Route>
        <Route component={Login} path={path.login} />
      </Switch>
    </BrowserRouter>
  )
}

export default Screens
