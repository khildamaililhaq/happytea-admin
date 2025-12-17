import { Switch, Route, useRouteMatch } from 'react-router-dom'
import Edit from './Edit'

function Garage() {
  const { path } = useRouteMatch()
  return (
    <Switch>
      <Route exact path={path} component={Edit} />
    </Switch>
  )
}

export default Garage
