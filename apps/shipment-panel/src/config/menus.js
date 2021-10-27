/* eslint-disable no-unused-vars */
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
      ['Truk', path.masterTruck],
      // ['Pengemudi', path.masterDriver],
      // ['Rute / Perjalanan', path.masterRouteTrip],
      // ['Tarif Biaya', path.masterCostRate],
      // ['Garasi / Pool', path.masterGarage],
      // ['Pos Pemeriksaan', path.masterCheckpoint],
      // ['Alamat', path.masterAddress],
      // ['Muatan', path.masterPayload],
      // ['Akses Pengguna', path.masterRoleAccess],
      // ['Akun Pengguna', path.masterUserAccount],
      ['Role', path.masterRole],
      ['Permission', path.masterPermission],
      ['Customer', path.masterCustomer],
    ],
  ],
  // ['Order', OrderIcon, path.order],
  // ['Antrian', QueueIcon, path.queue],
  // [
  //   'Monitoring',
  //   MonitoringIcon,
  //   [
  //     ['Overview', path.monitoringOverview],
  //     ['Rute Kendaraan', path.monitoringVehicleRoute],
  //     ['Perjalanan', path.monitoringTrip],
  //   ],
  // ],
  // ['Shipment', ShipmentIcon, path.shipment],
  // [
  //   'Laporan',
  //   ReportIcon,
  //   [
  //     ['Shipping', path.reportShipping],
  //     ['Petugas Lapangan', path.reportFieldOfficer],
  //     ['Petugas Koordinator', path.reportCoordinator],
  //   ],
  // ],
]
