import { Switch, Route, useRouteMatch } from 'react-router-dom'
import Create from './Create'
import Edit from './Edit'
import List from './List'

function Garage() {
  const { path } = useRouteMatch()
  return (
    <Switch>
      <Route exact path={path} component={List} />
      <Route exact path={`${path}/create`} component={Create} />
      <Route exact path={`${path}/:id`} component={Edit} />
    </Switch>
  )
}

export default Garage
