import { memo } from 'react'
import { Switch, Route } from 'react-router-dom'
import Layout from '@layouts/Main'
import path from '@config/path'
import Dashboard from '@screens/Dashboard'
import Order from '@screens/Order'

import MasterDataAddress from '@screens/MasterData/Address'
import MasterDataCheckpoint from '@screens/MasterData/Checkpoint'
import MasterDataCostRate from '@screens/MasterData/CostRate'
import MasterDataDriver from '@screens/MasterData/Driver'
import MasterDataGarage from '@screens/MasterData/Garage'
import MasterDataPayload from '@screens/MasterData/Payload'
import MasterDataRoleAccess from '@screens/MasterData/RoleAccess'
import MasterDataRoute from '@screens/MasterData/Route'
import MasterDataTruck from '@screens/MasterData/Truck'
import MasterDataUserAccount from '@screens/MasterData/UserAccount'

import NoContent from './NoContent'

function SecuredScreens() {
  return (
    <Layout>
      <Switch>
        <Route component={Dashboard} path={path.dashboard} />
        {/*  */}
        <Route component={MasterDataTruck} path={path.masterTruck} />
        <Route component={MasterDataDriver} path={path.masterDriver} />
        <Route component={MasterDataRoute} path={path.masterRoute} />
        <Route component={MasterDataCostRate} path={path.masterCostRate} />
        <Route component={MasterDataGarage} path={path.masterGarage} />
        <Route component={MasterDataCheckpoint} path={path.masterCheckpoint} />
        <Route component={MasterDataAddress} path={path.masterAddress} />
        <Route component={MasterDataPayload} path={path.masterPayload} />
        <Route component={MasterDataRoleAccess} path={path.masterRoleAccess} />
        <Route
          component={MasterDataUserAccount}
          path={path.masterUserAccount}
        />
        {/*  */}
        <Route component={Order} path={path.order} />
        <Route component={NoContent} path={path.queue} />
        {/*  */}
        <Route component={NoContent} path={path.monitoringOverview} />
        <Route component={NoContent} path={path.monitoringVehicleRoute} />
        <Route component={NoContent} path={path.monitoringTrip} />
        {/*  */}
        <Route component={NoContent} path={path.shipment} />
        {/*  */}
        <Route component={NoContent} path={path.reportShipping} />
        <Route component={NoContent} path={path.reportFieldOfficer} />
        <Route component={NoContent} path={path.reportCoordinator} />
      </Switch>
    </Layout>
  )
}

export default memo(SecuredScreens)
