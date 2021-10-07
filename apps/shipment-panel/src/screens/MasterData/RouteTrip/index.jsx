import { Switch, Route, useRouteMatch } from 'react-router-dom'
import List from './List'
import Edit from './Edit'

function RouteTrip() {
  const { path } = useRouteMatch()
  return (
    <Switch>
      <Route exact path={path} component={List} />
      <Route exact path={`${path}/:id`} component={Edit} />
    </Switch>
  )
}

export default RouteTrip
