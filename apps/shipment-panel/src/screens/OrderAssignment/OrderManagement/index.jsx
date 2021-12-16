import { Switch, Route, useRouteMatch } from 'react-router-dom'
import Edit from './Edit'
import List from './List'
import Create from './Create'
import Assignment from './Assignment'

function OrderManagement() {
  const { path } = useRouteMatch()
  return (
    <Switch>
      <Route exact path={path} component={List} />
      <Route exact path={`${path}/create`} component={Create} />
      <Route exact path={`${path}/:id`} component={Edit} />
      <Route exact path={`${path}/:do_id/:id/:assignment_name`} component={Assignment} />
    </Switch>
  )
}

export default OrderManagement
