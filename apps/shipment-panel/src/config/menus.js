import { ReactComponent as DashboardIcon } from '@assets/menu/dashboard.svg'
import { ReactComponent as MasterIcon } from '@assets/menu/master-data.svg'
import { ReactComponent as DriverIcon } from '@assets/menu/partner.svg'
import { ReactComponent as TruckIcon } from '@assets/menu/truck.svg'
import { ReactComponent as FinanceIcon } from '@assets/menu/finance.svg'
import { ReactComponent as ShipmentIcon } from '@assets/menu/shipment.svg'
import { ReactComponent as OrderIcon } from '@assets/menu/order-assignment.svg'
import { useSelector } from 'react-redux'

import path from '@config/path'

const raw = [
  ['Dashboard', DashboardIcon, path.dashboard, true, 'dasboard.all.index'],
  [
    'Master Data',
    MasterIcon,
    [
      ['Karyawan', path.masterEmployee, true, 'master_data.employee.index'],
      ['Tujuan', path.masterDestination, false, 'master.destination.index'],
      ['Lini Produksi', path.masterPlant, true, 'master_data.plant.index'],
      ['Material & Bahan Baku', path.masterMaterial, true, 'master_data.material.index'],
      ['Cup & Kemasan', path.masterCup, true, 'master_data.cup.index'],
      ['Produk', path.masterLading, true, 'master_data.product.index'],
      ['Varian Produk', path.masterProductVariant, true, 'master_data.product_variant.index'],
      ['Pengguna', path.secureError404, false, 'master.user.index'],
      ['Petugas Lapangan', path.masterFieldOfficer, false, 'master.field_office.index'],
      ['Role', path.masterRole, true, 'master_data.role.index'],
      ['Permission', path.masterPermission, false, 'master.permission.index'],
      ['Setting', path.setting, true, 'master_data.setting.index'],
      ['Kota', path.masterCity, false, 'master.city.index'],
      ['Kecamatan', path.masterDistrict, false, 'master.district.index'],
      ['Kelurahan', path.masterSubdistrict, false, 'master.village.index'],
    ],
    true,
  ],
  [
    'Pesanan & Customer',
    OrderIcon,
    [
      ['Pesanan', path.orderManagement, true, 'order_and_customer.order.index'],
      ['Customer', path.masterCustomer, true, 'order_and_customer.customer.index'],
      ['Retur', path.retur, true, 'order.retur.index'],
      ['Assignment', path.secureError404, false, 'master.village.index'],
      ['Unfill Order', path.secureError404, false, 'master.village.index'],
    ],
    true,
  ],
  [
    'Produksi',
    ShipmentIcon,
    [
      ['Batch Produksi', path.batch, true, 'production.batch.index'],
      ['Produk Stok', path.productStock, true, 'production.product_stock.index'],
      ['Special Case Shipment', path.secureError404, false, 'shipment.special_case.index'],
    ],
    true,
  ],
  [
    'Gudang',
    ShipmentIcon,
    [
      ['Rencana Produksi', path.batchWarehouse, true, 'warehouse.batch.index'],
      [
        'Transaksi Stok Material',
        path.stockTransaction,
        true,
        'warehouse.material_transaction.index',
      ],
      ['Stock Material', path.stockExisting, true, 'warehouse.material_stock.index'],
    ],
    true,
  ],
  [
    'Packing & Pengiriman',
    ShipmentIcon,
    [
      ['Packing', path.packing, true, 'packing_and_delivery.packing.index'],
      ['Pengambilan', path.picking, true, 'packing_and_delivery.picking.index'],
      ['Pengiriman', path.delivery, true, 'packing_and_delivery.delivery.index'],
    ],
    true,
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
    false,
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
    false,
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

function menus() {
  const menu_ = raw.filter(([, , , active]) => active)
  const unfilteredMenu = menu_.map((menu) => {
    const _menu = menu
    if (Array.isArray(_menu[2])) {
      _menu[2] = _menu[2].filter(([, , active]) => active)
    }

    return _menu
  })

  // eslint-disable-next-line react-hooks/rules-of-hooks
  const availableMenu = useSelector(({ auth }) => auth?.menus ?? false)

  const filteredMenu = unfilteredMenu.map((menu) => {
    const _menu = menu
    if (Array.isArray(_menu[2])) {
      _menu[2] = _menu[2].filter(([, , , permission]) => availableMenu.includes(permission))
    }
    return _menu
  })

  return filteredMenu
}

export default menus
