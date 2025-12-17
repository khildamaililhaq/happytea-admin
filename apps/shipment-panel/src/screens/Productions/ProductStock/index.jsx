//
import { Switch, Route, useRouteMatch } from 'react-router-dom'
import { memo } from 'react'

//
import config from './config'
import List from './List'

function Index() {
  const { path } = useRouteMatch()
  return (
    <Switch>
      <Route exact path={path} component={List} />
    </Switch>
  )
}

const MemoizedIndex = memo(Index)

MemoizedIndex.displayName = `${config.name}_INDEX`

export default MemoizedIndex
