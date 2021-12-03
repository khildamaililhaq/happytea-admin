import React from 'react'
import { Route, useRouteMatch, Switch } from 'react-router'
import List from './List'
import Create from './Create'
import Edit from './Edit'

const LadingCost = () => {
  const { path } = useRouteMatch()
  return (
    <Switch>
      <Route exact path={path} component={List} />
      <Route exact path={`${path}/create`} component={Create} />
      <Route exact path={`${path}/:id`} component={Edit} />
    </Switch>
  )
}

export default LadingCost
