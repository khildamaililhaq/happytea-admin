import { Switch, Route, useRouteMatch } from 'react-router-dom'
import { memo } from 'react'
import List from './List'
import Edit from './Edit'
import Create from './Create'

function Permission() {
  const { path } = useRouteMatch()
  return (
    <Switch>
      <Route exact path={path} component={List} />
      <Route exact path={`${path}/create`} component={Create} />
      <Route exact path={`${path}/:id`} component={Edit} />
    </Switch>
  )
}

export default memo(Permission)
