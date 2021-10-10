import { Switch, Route, useRouteMatch } from 'react-router-dom'
import Index from './Address'

function Address() {
  const { path } = useRouteMatch()
  return (
    <Switch>
      <Route exact path={path} component={Index} />
    </Switch>
  )
}

export default Address
