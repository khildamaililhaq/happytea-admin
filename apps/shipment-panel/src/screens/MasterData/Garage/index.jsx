import { Switch, Route, useRouteMatch } from 'react-router-dom'
import Index from './Garage'

function Garage() {
  const { path } = useRouteMatch()
  return (
    <Switch>
      <Route exact path={path} component={Index} />
    </Switch>
  )
}

export default Garage
