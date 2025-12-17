import { memo } from 'react'
import { Switch, Route, Redirect, useRouteMatch } from 'react-router-dom'
import loadable from '@loadable/component'
import Layout from '@layouts/Main'
import path from '@config/path'
import feature from '@config/feature'
import Order from '@screens/Order'
import MasterDataDriver from '@root/screens/ManagementDriver/Driver'
import MasterDataRoleAccess from '@screens/MasterData/RoleAccess'
import MasterDataRouteTrip from '@screens/MasterData/RouteTrip'
import MasterDataUserAccount from '@screens/MasterData/UserAccount'
import MasterDataRole from '@screens/MasterData/Role'
import MasterDataPermission from '@screens/MasterData/Permission'
import MasterDataCustomer from '@screens/MasterData/Customer'
import MasterDataMaterial from '@root/screens/MasterData/Material'
import MasterDataProduct from '@root/screens/MasterData/Product'
import MasterDataEmployee from '@screens/MasterData/Employee'
import MasterPlant from '@screens/MasterData/Plant'
import MasterCup from '@screens/MasterData/Cup'
import ProductVariant from '@screens/MasterData/ProductVariant'
import Setting from '@screens/MasterData/Setting'
import DriverRequestAccount from '@screens/ManagementDriver/RequestAccount'

import FinanceDriverAllowance from '@root/screens/Finance/DriverAllowance'
import FinanceLadingCost from '@screens/Finance/LadingCost'

import TruckManagement from '@screens/Truck/Truck'
import TruckTrailer from '@screens/Truck/Trailer'
import OrderManagement from '@root/screens/OrderAssignment/Order'
import Packing from '@root/screens/OrderAssignment/Packing'
import Picking from '@root/screens/OrderAssignment/Picking'
import Deliveries from '@root/screens/OrderAssignment/Deliveries'
import Retur from '@screens/OrderAssignment/Retur'

import StockTransaction from '@screens/Productions/StockTransaction'
import StockExisting from '@screens/Productions/StockExisting'
import Batch from '@screens/Productions/Batch'
import ProductStock from '@screens/Productions/ProductStock'
import BatchWarehouse from '@screens/Warehouse/Batch'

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
        <Route component={MasterDataRoleAccess} path={path.masterRoleAccess} />
        <Route component={MasterDataUserAccount} path={path.masterUserAccount} />
        <Route component={MasterDataRole} path={path.masterRole} />
        <Route component={MasterDataPermission} path={path.masterPermission} />
        <Route component={MasterDataCustomer} path={path.masterCustomer} />
        <Route component={MasterDataMaterial} path={path.masterMaterial} />
        <Route component={MasterDataProduct} path={path.masterLading} />
        <Route component={MasterDataEmployee} path={path.masterEmployee} />
        <Route component={MasterPlant} path={path.masterPlant} />
        <Route component={MasterCup} path={path.masterCup} />
        <Route component={ProductVariant} path={path.masterProductVariant} />
        <Route component={Setting} path={path.setting} />

        {/*  */}
        <Route component={OrderManagement} path={path.orderManagement} />
        <Route component={Packing} path={path.packing} />
        <Route component={Picking} path={path.picking} />
        <Route component={Deliveries} path={path.delivery} />
        <Route component={Retur} path={path.retur} />
        {/*  */}

        {/*  */}
        <Route component={BatchWarehouse} path={path.batchWarehouse} />
        {/*  */}

        {/*  */}
        <Route component={StockTransaction} path={path.stockTransaction} />
        <Route component={StockExisting} path={path.stockExisting} />
        <Route component={Batch} path={path.batch} />
        <Route component={ProductStock} path={path.productStock} />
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
