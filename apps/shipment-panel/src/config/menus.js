import { ReactComponent as DashboardIcon } from '@assets/menu/dashboard.svg'
import { ReactComponent as MasterIcon } from '@assets/menu/master-data.svg'
import { ReactComponent as DriverIcon } from '@assets/menu/partner.svg'
import { ReactComponent as TruckIcon } from '@assets/menu/truck.svg'
import { ReactComponent as FinanceIcon } from '@assets/menu/finance.svg'
import { ReactComponent as ShipmentIcon } from '@assets/menu/shipment.svg'
import { ReactComponent as OrderIcon } from '@assets/menu/order-assignment.svg'

import path from '@config/path'

let raw = [
  ['Dashboard', DashboardIcon, path.dashboard, true, 'dasboard.all.index'],
  [
    'Master Data',
    MasterIcon,
    [
      ['Karyawan', path.masterEmployee, true, 'master.employee.index'],
      ['Customer', path.masterCustomer, true, 'master.customer.index'],
      ['Tujuan', path.masterDestination, true, 'master.destination.index'],
      ['Plant', path.masterPlant, true, 'master.plant.index'],
      ['Garasi / Pool', path.masterGarage, true, 'master.garage.index'],
      ['Muatan', path.masterLading, true, 'master.lading.index'],
      ['Pengguna', path.secureError404, false, 'master.user.index'],
      ['Petugas Lapangan', path.masterFieldOfficer, false, 'master.field_office.index'],
      ['Role', path.masterRole, true, 'master.role.index'],
      ['Permission', path.masterPermission, false, 'master.permission.index'],
      ['Provinsi', path.masterProvince, false, 'master.province.index'],
      ['Kota', path.masterCity, false, 'master.city.index'],
      ['Kecamatan', path.masterDistrict, false, 'master.district.index'],
      ['Kelurahan', path.masterSubdistrict, false, 'master.village.index'],
    ],
    true,
  ],
  [
    'Order & Assignment',
    OrderIcon,
    [
      ['Manajemen DO', path.orderManagement, true, 'master.village.index'],
      ['Assignment', path.secureError404, false, 'master.village.index'],
      ['Unfill Order', path.secureError404, false, 'master.village.index'],
    ],
    true,
  ],
  [
    'Shipment',
    ShipmentIcon,
    [
      ['Overview', path.secureError404, false, 'shipment.overview.index'],
      ['Monitoring Shipment', path.secureError404, false, 'shipment.monitoring.index'],
      ['Special Case Shipment', path.secureError404, false, 'shipment.special_case.index'],
    ],
    false,
  ],
  [
    'Truk',
    TruckIcon,
    [
      ['Monitoring Truk', path.truckMonitoring, true, 'truck.monitoring.index'],
      ['Manajemen Truk', path.truckManagement, true, 'truck.management.index'],
      ['Manajemen Gandengan', path.truckTrailer, true, 'truck.trailer.index'],
      ['Maintenance', path.secureError404, false, 'truck.maintenance.index'],
      ['Laporan Truk', path.secureError404, false, 'truck.report.index'],
    ],
    true,
  ],
  [
    'Driver',
    DriverIcon,
    [
      ['Monitoring Driver', path.secureError404, false, 'driver.monitoring.index'],
      ['Manajemen Driver', path.masterDriver, true, 'driver.management.index'],
      ['Permintaan Akun Baru', path.driverRequestAccount, true, 'driver.new_account.index'],
      ['Laporan Driver', path.secureError404, false, 'driver.report.index'],
    ],
    true,
  ],
  [
    'Finance',
    FinanceIcon,
    [
      ['Overview', path.secureError404, false, 'finance.overview.index'],
      ['Master Uang Jalan', path.financeDriverAllowance, true, 'finance.driver_allowance.index'],
      ['Master Harga Muatan', path.financeLadingCost, true, 'finance.lading_cost.index'],
      ['Pengeluaran Kas', path.secureError404, false, 'finance.cash_disbursement.index'],
      ['Laporan Cashflow', path.secureError404, false, 'finance.cashflow_report.index'],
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
