import { Switch, Route, useRouteMatch } from 'react-router-dom'
import Index from './RoleAccess'

function RoleAccess() {
  const { path } = useRouteMatch()
  return (
    <Switch>
      <Route exact path={path} component={Index} />
    </Switch>
  )
}

export default RoleAccess
