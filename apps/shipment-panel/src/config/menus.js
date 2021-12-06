import { ReactComponent as DashboardIcon } from '@assets/menu/dashboard.svg'
import { ReactComponent as MasterIcon } from '@assets/menu/master-data.svg'
import { ReactComponent as DriverIcon } from '@assets/menu/partner.svg'
import { ReactComponent as TruckIcon } from '@assets/menu/truck.svg'
import { ReactComponent as FinanceIcon } from '@assets/menu/finance.svg'
import { ReactComponent as ShipmentIcon } from '@assets/menu/shipment.svg'
import { ReactComponent as OrderIcon } from '@assets/menu/order-assignment.svg'

import path from '@config/path'

let raw = [
  ['Dashboard', DashboardIcon, path.dashboard, true],
  [
    'Master Data',
    MasterIcon,
    [
      ['Karyawan', path.masterEmployee, true],
      ['Customer', path.masterCustomer, true],
      ['Tujuan', path.masterDestination, true],
      ['Plant', path.masterPlant, true],
      ['Garasi / Pool', path.masterGarage, true],
      ['Muatan', path.masterLading, true],
      ['Pengguna', path.secureError404, false],
      ['Petugas Lapangan', path.masterFieldOfficer, false],
      ['Role', path.masterRole, true],
      ['Permission', path.masterPermission, true],
      ['Provinsi', path.masterProvince, false],
      ['Kota', path.masterCity, false],
      ['Kecamatan', path.masterDistrict, false],
      ['Kelurahan', path.masterSubdistrict, false],
    ],
    true,
  ],
  [
    'Order & Assignment',
    OrderIcon,
    [
      ['Manajemen DO', path.orderManagement, true],
      ['Assignment', path.secureError404, false],
      ['Unfill Order', path.secureError404, false],
    ],
    true,
  ],
  [
    'Shipment',
    ShipmentIcon,
    [
      ['Overview', path.secureError404, false],
      ['Monitoring Shipment', path.secureError404, false],
      ['Special Case Shipment', path.secureError404, false],
    ],
    false,
  ],
  [
    'Truk',
    TruckIcon,
    [
      ['Monitoring Truk', path.truckMonitoring, true],
      ['Manajemen Truk', path.truckManagement, true],
      ['Manajemen Gandengan', path.truckTrailer, true],
      ['Maintenance', path.secureError404, false],
      ['Laporan Truk', path.secureError404, false],
    ],
    true,
  ],
  [
    'Driver',
    DriverIcon,
    [
      ['Monitoring Driver', path.secureError404, false],
      ['Manajemen Driver', path.masterDriver, true],
      ['Permintaan Akun Baru', path.driverRequestAccount, true],
      ['Laporan Driver', path.secureError404, false],
    ],
    true,
  ],
  [
    'Finance',
    FinanceIcon,
    [
      ['Overview', path.secureError404, false],
      ['Master Uang Jalan', path.financeDriverAllowance, true],
      ['Master Harga Muatan', path.financeLadingCost, true],
      ['Pengeluaran Kas', path.secureError404, false],
      ['Laporan Cashflow', path.secureError404, false],
    ],
    true,
  ],
]

raw = raw.filter(([, , , active]) => active)
raw = raw.map((menu) => {
  const _menu = menu
  if (Array.isArray(_menu[2])) {
    _menu[2] = _menu[2].filter(([, , active]) => active)
  }

  return _menu
})

const menus = raw
export default menus
