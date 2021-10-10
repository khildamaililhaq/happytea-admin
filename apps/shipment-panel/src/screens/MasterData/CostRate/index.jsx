import { Switch, Route, useRouteMatch } from 'react-router-dom'
import Index from './CostRate'

function CostRate() {
  const { path } = useRouteMatch()
  return (
    <Switch>
      <Route exact path={path} component={Index} />
    </Switch>
  )
}

export default CostRate
