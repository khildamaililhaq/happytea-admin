import { Switch, Route, useRouteMatch } from 'react-router-dom'
import CreateNewDriverForm from './CreateNewDriverForm'
import AssignDriverForm from './AssignDriverForm'
import List from './List'

function Garage() {
  const { path } = useRouteMatch()
  return (
    <Switch>
      <Route exact path={path} component={List} />
      <Route exact path={`${path}/create-new-driver/:id`} component={CreateNewDriverForm} />
      <Route exact path={`${path}/assign-to-driver/:id`} component={AssignDriverForm} />
    </Switch>
  )
}

export default Garage
