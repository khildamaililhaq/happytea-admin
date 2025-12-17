/* eslint-disable no-unused-vars */
import { Box, Typography, Card, Stack } from '@mui/material'
import NotificationButton from '@components/NotificationButton'
import { SvgImage, MapViewer } from '@sanlog/components'
import { Moped, ShoppingBag, Paid, Sell } from '@mui/icons-material'
import { Fragment, useState } from 'react'
import LineChart from '@components/LineChart'
import DoughnutChart from '@components/DoughnutChart'
import env from '@config/env'
import { useQuery } from 'react-query'
import { dashboards } from '@api'
import ListMaterial from '@screens/Productions/StockExisting/List'

function Dashboard() {
  const [data, setData] = useState({})
  useQuery(['dashboard', 'card'], dashboards.card, {
    onSuccess: ({ data: item }) => setData(item),
  })

  console.log(data)

  return (
    <Fragment>
      <Stack sx={{ p: 2, backgroundColor: (theme) => theme.palette.grey[100] }}>
        <Stack direction="row" spacing={2}>
          <Card
            direction="row"
            sx={{ flex: 1, borderRadius: 1, alignItems: 'center', p: 2 }}
            variant="outlined"
            component={Stack}
            spacing={2}
          >
            <SvgImage icon={Sell} color="green" />
            <Typography>Order Hari Ini :</Typography>
            <Typography>{data?.order_today}</Typography>
          </Card>
          <Card
            direction="row"
            sx={{ flex: 1, borderRadius: 1, alignItems: 'center', p: 2 }}
            variant="outlined"
            component={Stack}
            spacing={2}
          >
            <SvgImage icon={Sell} color="blue" />
            <Typography>Order Selesai :</Typography>
            <Typography>{data?.order_count}</Typography>
          </Card>
          <Card
            direction="row"
            sx={{ flex: 1, borderRadius: 1, alignItems: 'center', p: 2 }}
            variant="outlined"
            component={Stack}
            spacing={2}
          >
            <SvgImage icon={ShoppingBag} color="green" />
            <Typography>Produk Terjual :</Typography>
            <Typography>{data?.item_delivered}</Typography>
          </Card>
          <Card
            direction="row"
            sx={{ flex: 1, borderRadius: 1, alignItems: 'center', p: 2 }}
            variant="outlined"
            component={Stack}
            spacing={2}
          >
            <SvgImage icon={ShoppingBag} color="blue" />
            <Typography>Produk Terjual Hari Ini:</Typography>
            <Typography>{data?.item_delivered_today}</Typography>
          </Card>
        </Stack>
        <Stack direction="row" spacing={2}>
          <Card
            direction="row"
            sx={{ flex: 1, borderRadius: 1, alignItems: 'center', p: 2 }}
            variant="outlined"
            component={Stack}
            spacing={2}
          >
            <SvgImage icon={Paid} color="green" />
            <Typography>Pembayaran Hari ini :</Typography>
            <Typography>{data?.today_payment}</Typography>
          </Card>
          <Card
            direction="row"
            sx={{ flex: 1, borderRadius: 1, alignItems: 'center', p: 2 }}
            variant="outlined"
            component={Stack}
            spacing={2}
          >
            <SvgImage icon={Paid} color="blue" />
            <Typography>Pembayaran Bulan ini :</Typography>
            <Typography>{data?.monthly_payment}</Typography>
          </Card>
          <Card
            direction="row"
            sx={{ flex: 1, borderRadius: 1, alignItems: 'center', p: 2 }}
            variant="outlined"
            component={Stack}
            spacing={2}
          >
            <SvgImage icon={Paid} color="red" />
            <Typography>Piutang :</Typography>
            <Typography>{data?.os}</Typography>
          </Card>
        </Stack>
        <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
          {/* <DoughnutChart
            title="Expens"
            isLoading={false}
            data={[
              { date: '2001-10-10', value: 10 },
              { date: '2001-11-10', value: 20 },
              { date: '2001-12-9', value: 15 },
              { date: '2001-1-10', value: 10 },
              { date: '2001-4-10', value: 20 },
              { date: '2001-10-9', value: 15 },
            ]}
          /> */}
          <ListMaterial />
          {/* <LineChart
            title="Revenue"
            isLoading={false}
            data={[
              { date: '2001-10-10', value: 10 },
              { date: '2001-11-10', value: 20 },
              { date: '2001-12-9', value: 15 },
              { date: '2001-1-10', value: 10 },
              { date: '2001-4-10', value: 20 },
              { date: '2001-10-9', value: 15 },
            ]}
          /> */}
        </Stack>
        {/* <Box sx={{ p: 2 }}>
          <Typography>Dashboard</Typography>
          <NotificationButton />
        </Box>
        <Box sx={{ backgroundColor: 'blue', height: '400px' }}>
          <MapViewer mapboxApiAccessToken={env.MAPBOX_API_ACCESS_TOKEN} />
        </Box> */}
      </Stack>
    </Fragment>
  )
}

export default Dashboard
