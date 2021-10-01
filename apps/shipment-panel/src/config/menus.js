import { ReactComponent as DashboardIcon } from '@assets/dashboard_icon.svg'
import { ReactComponent as OrderIcon } from '@assets/order_icon.svg'
import { ReactComponent as QueueIcon } from '@assets/queue_icon.svg'
import { ReactComponent as MasterIcon } from '@assets/master_icon.svg'
import { ReactComponent as MonitoringIcon } from '@assets/monitoring_icon.svg'
import { ReactComponent as ShipmentIcon } from '@assets/shipment_icon.svg'
import { ReactComponent as ReportIcon } from '@assets/report_icon.svg'

import path from '@config/path'

export default [
  ['Dashboard', DashboardIcon, path.dashboard],
  [
    'Master Data',
    MasterIcon,
    [
      ['Truck', path.masterTruck],
      ['Driver', path.masterDriver],
      ['Route', path.masterRoute],
      ['Cost Rate', path.masterCostRate],
      ['Garage', path.masterGarage],
      ['Checkpoint', path.masterCheckpoint],
      ['Address', path.masterAddress],
      ['Payload', path.masterPayload],
      ['Role Access', path.masterRoleAccess],
      ['User Account', path.masterUserAccount],
    ],
  ],
  ['Order', OrderIcon, path.order],
  ['Antrian', QueueIcon, path.queue],
  [
    'Monitoring',
    MonitoringIcon,
    [
      ['Overview', path.monitoringOverview],
      ['Rute Kendaraan', path.monitoringVehicleRoute],
      ['Perjalanan', path.monitoringTrip],
    ],
  ],
  ['Shipment', ShipmentIcon, path.shipment],
  [
    'Laporan',
    ReportIcon,
    [
      ['Shipping', path.reportShipping],
      ['Petugas Lapangan', path.reportFieldOfficer],
      ['Petugas Koordinator', path.reportCoordinator],
    ],
  ],
]
