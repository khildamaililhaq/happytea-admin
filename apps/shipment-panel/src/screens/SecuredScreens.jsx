import { memo } from 'react'
import { Switch, Route, Redirect, useRouteMatch } from 'react-router-dom'
import loadable from '@loadable/component'
import Layout from '@layouts/Main'
import path from '@config/path'
import feature from '@config/feature'
import Order from '@screens/Order'
import MasterDataAddress from '@screens/MasterData/Address'
import MasterDataCheckpoint from '@screens/MasterData/Checkpoint'
import MasterDataCostRate from '@screens/MasterData/CostRate'
import MasterDataDriver from '@root/screens/ManagementDriver/Driver'
import MasterDataGarage from '@screens/MasterData/Garage'
import MasterDataPayload from '@screens/MasterData/Payload/Payload'
import MasterDataRoleAccess from '@screens/MasterData/RoleAccess'
import MasterDataRouteTrip from '@screens/MasterData/RouteTrip'
import MasterDataUserAccount from '@screens/MasterData/UserAccount'
import MasterDataRole from '@screens/MasterData/Role'
import MasterDataPermission from '@screens/MasterData/Permission'
import MasterDataCustomer from '@screens/MasterData/Customer'
import MasterDataProvince from '@screens/MasterData/Province'
import MasterDataCity from '@screens/MasterData/City'
import MasterDataDistrict from '@screens/MasterData/District'
import MasterDataSubdistrict from '@screens/MasterData/Subdistrict'
import MasterDataLading from '@screens/MasterData/Lading'
import MasterDestination from '@screens/MasterData/Destination'
import MasterDataEmployee from '@screens/MasterData/Employee'
import MasterFieldOfficer from '@screens/MasterData/FieldOfficer'
import MasterPlant from '@screens/MasterData/Plant'
import DriverRequestAccount from '@screens/ManagementDriver/RequestAccount'

import FinanceDriverAllowance from '@root/screens/Finance/DriverAllowance'
import FinanceLadingCost from '@screens/Finance/LadingCost'

import TruckMonitoring from '@screens/Truck/Monitoring'
import TruckManagement from '@screens/Truck/Truck'
import TruckTrailer from '@screens/Truck/Trailer'
import OrderManagement from '@root/screens/OrderAssignment/OrderManagement'

import NoContent from '@screens/NoContent'
import NotFound from '@screens/NotFound'

const Dashboard = loadable(() => import('@screens/Dashboard'))

function SecuredScreens() {
  const { path: routePath } = useRouteMatch()
  return (
    <Layout>
      <Switch>
        <Route path={routePath} exact>
          <Redirect to={path.dashboard} />
        </Route>
        <Route component={Dashboard} path={path.dashboard} />
        <Route component={TruckManagement} path={path.truckManagement} />
        <Route component={TruckTrailer} path={path.truckTrailer} />
        <Route
          component={feature.masterDataRouteTrip ? MasterDataRouteTrip : NoContent}
          path={path.masterRouteTrip}
        />

        <Route component={MasterDataDriver} path={path.masterDriver} />
        <Route component={DriverRequestAccount} path={path.driverRequestAccount} />
        <Route component={MasterDataCostRate} path={path.masterCostRate} />
        <Route component={MasterDataGarage} path={path.masterGarage} />
        <Route component={MasterDestination} path={path.masterDestination} />
        <Route component={MasterDataCheckpoint} path={path.masterCheckpoint} />
        <Route component={MasterDataAddress} path={path.masterAddress} />
        <Route component={MasterDataPayload} path={path.masterPayload} />
        <Route component={MasterDataRoleAccess} path={path.masterRoleAccess} />
        <Route component={MasterDataUserAccount} path={path.masterUserAccount} />
        <Route component={MasterDataRole} path={path.masterRole} />
        <Route component={MasterDataPermission} path={path.masterPermission} />
        <Route component={MasterDataCustomer} path={path.masterCustomer} />
        <Route component={MasterDataProvince} path={path.masterProvince} />
        <Route component={MasterDataCity} path={path.masterCity} />
        <Route component={MasterDataDistrict} path={path.masterDistrict} />
        <Route component={MasterDataSubdistrict} path={path.masterSubdistrict} />
        <Route component={MasterDataLading} path={path.masterLading} />
        <Route component={MasterDataEmployee} path={path.masterEmployee} />
        <Route component={MasterFieldOfficer} path={path.masterFieldOfficer} />
        <Route component={MasterPlant} path={path.masterPlant} />
        <Route component={TruckMonitoring} path={path.truckMonitoring} />

        {/*  */}
        <Route component={OrderManagement} path={path.orderManagement} />
        {/*  */}
        <Route component={FinanceDriverAllowance} path={path.financeDriverAllowance} />
        <Route component={FinanceLadingCost} path={path.financeLadingCost} />
        {/*  */}
        <Route component={feature.order ? Order : NoContent} path={path.order} />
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
        {/*  */}
        <Route component={NotFound} path={path.secureError404} />
        {/*  */}
        <Route path="*">
          <Redirect to={path.secureError404} />
        </Route>
      </Switch>
    </Layout>
  )
}

export default memo(SecuredScreens)
