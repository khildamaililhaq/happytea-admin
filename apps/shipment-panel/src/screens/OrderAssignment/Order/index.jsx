import React from 'react'
import { Route, useRouteMatch, Switch } from 'react-router'
import List from './List'
import Create from './Create'
import Edit from './Edit'
import Show from './Show'
import CreatePayment from './CreatePayment'

const LadingCost = () => {
  const { path } = useRouteMatch()
  return (
    <Switch>
      <Route exact path={path} component={List} />
      <Route exact path={`${path}/create`} component={Create} />
      <Route exact path={`${path}/:id`} component={Edit} />
      <Route exact path={`${path}/:id/show`} component={Show} />
      <Route exact path={`${path}/:id/create`} component={CreatePayment} />
    </Switch>
  )
}

export default LadingCost
