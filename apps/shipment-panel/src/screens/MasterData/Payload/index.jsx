import { Switch, Route, useRouteMatch } from 'react-router-dom'
import Index from './Payload'

function Payload() {
  const { path } = useRouteMatch()
  return (
    <Switch>
      <Route exact path={path} component={Index} />
    </Switch>
  )
}

export default Payload
