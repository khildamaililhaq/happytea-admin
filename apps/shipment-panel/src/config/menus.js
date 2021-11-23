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
      ['Karyawan', path.masterEmployee],
      // ['Petugas Lapangan', path.masterFieldOfficer],
      ['Customer', path.masterCustomer],
      ['Tujuan', path.masterDestination],
      ['Plant', path.masterPlant],
      ['Garasi / Pool', path.masterGarage],
      ['Muatan', path.masterLading],
      ['Role', path.masterRole],
      ['Permission', path.masterPermission],
      ['Provinsi', path.masterProvince],
      ['Kota', path.masterCity],
      ['Kecamatan', path.masterDistrict],
      ['Kelurahan', path.masterSubdistrict],
    ],
  ],
  // [
  //   'Order & Assignment',
  //   OrderIcon,
  //   [
  //     ['Order', path.secureError404],
  //     ['Assignment', path.secureError404],
  //     ['Unfill Order', path.secureError404],
  //   ],
  // ],
  // [
  //   'Shipment',
  //   MonitoringIcon,
  //   [
  //     ['Overview', path.secureError404],
  //     ['Monitoring Shipment', path.secureError404],
  //     ['Spesial Case Shipment', path.secureError404],
  //   ],
  // ],
  [
    'Truk',
    ShipmentIcon,
    [
      ['Manajemen Truk', path.masterTruck],
      ['Manajemen Gandengan', path.masterTrailer],
      // ['Monitoring Truk', path.secureError404],
      // ['Maintenance', path.secureError404],
      // ['Laporan Truk', path.secureError404],
    ],
  ],
  // [
  //   'Driver',
  //   QueueIcon,
  //   [
  //     ['Manajemen Driver', path.secureError404],
  //     ['Monitoring Driver', path.secureError404],
  //     ['Laporan Driver', path.secureError404],
  //   ],
  // ],
  [
    'Driver',
    QueueIcon,
    [
      ['Manajemen Driver', path.masterDriver],
      ['Permintaan Akun Baru', path.driverRequestAccount],
      // ['Monitoring Driver', path.secureError404],
      // ['Laporan Driver', path.secureError404],
    ],
  ],
  // [
  //   'Finance',
  //   ReportIcon,
  //   [
  //     ['Overview', path.secureError404],
  //     ['Pengeluaran Kas', path.secureError404],
  //     ['Laporan Cashflow', path.secureError404],
  //   ],
  // ],
]
