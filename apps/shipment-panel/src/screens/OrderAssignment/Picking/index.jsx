import { Switch, Route, useRouteMatch } from 'react-router-dom'
import Edit from './Edit'
import List from './List'
import Create from './Create'
import Assignment from './Assignment'
import Shipment from './Shipment'
import GenerateQRCode from './GenerateQRCode'
import Finish from './Finish'

function OrderManagement() {
  const { path } = useRouteMatch()
  return (
    <Switch>
      <Route exact path={path} component={List} />
      <Route exact path={`${path}/create`} component={Create} />
      <Route exact path={`${path}/:id`} component={Edit} />
      <Route exact path={`${path}/:id/finish`} component={Finish} />
      <Route exact path={`${path}/:assignment_name/:id`} component={Assignment} />
      <Route exact path={`${path}/shipment/:truck_id`} component={Shipment} />
      <Route exact path={`${path}/driver/generate-qr-code`} component={GenerateQRCode} />
    </Switch>
  )
}

export default OrderManagement
