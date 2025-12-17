//
import { Switch, Route, useRouteMatch } from 'react-router-dom'
import { memo } from 'react'

//
import config from './config'
import List from './List'
import Edit from './Edit'
import Create from './Create'
import Show from './Show'

function Index() {
  const { path } = useRouteMatch()
  return (
    <Switch>
      <Route exact path={path} component={List} />
      <Route exact path={`${path}/create`} component={Create} />
      <Route exact path={`${path}/:id`} component={Edit} />
      <Route exact path={`${path}/:id/show`} component={Show} />
    </Switch>
  )
}

const MemoizedIndex = memo(Index)

MemoizedIndex.displayName = `${config.name}_INDEX`

export default MemoizedIndex
