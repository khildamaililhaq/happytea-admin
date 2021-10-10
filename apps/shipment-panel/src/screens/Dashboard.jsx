import { Box, Typography, Card, Stack, Button } from '@mui/material'
import NotificationButton from '@components/NotificationButton'
import { SvgImage, MapViewer } from '@sanlog/components'
import { ReactComponent as DashboardCost } from '@assets/dashboard_cost.svg'
import { ReactComponent as DashboardRevenue } from '@assets/dashboard_revenue.svg'
import { ReactComponent as DashboardOrder } from '@assets/dashboard_order.svg'
// eslint-disable-next-line max-len
import { ReactComponent as DummyDashboardExpenses } from '@assets/dummy_dashboard_expenses.svg'
// eslint-disable-next-line max-len
import { ReactComponent as DummyDashboardRevenue } from '@assets/dummy_dashboard_revenue.svg'
import { useEffect, Fragment } from 'react'
// import Axios from 'axios'
import LineChart from '@components/LineChart'
import DoughnutChart from '@components/DoughnutChart'
import env from '@config/env'

function Dashboard() {
  // eslint-disable-next-line no-unused-vars

  useEffect(() => {
    // eslint-disable-next-line no-console
    // Axios.get('/api/users').then((response) => console.log(response))
  }, [])

  const methodDoesNotExist = () => {
    throw new Error('ini error baru')
  }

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
            <SvgImage icon={DashboardOrder} />
            <Typography>Total Order</Typography>
          </Card>
          <Card
            direction="row"
            sx={{ flex: 1, borderRadius: 1, alignItems: 'center', p: 2 }}
            variant="outlined"
            component={Stack}
            spacing={2}
          >
            <SvgImage icon={DashboardRevenue} />
            <Typography>Total Order</Typography>
          </Card>
          <Card
            direction="row"
            sx={{ flex: 1, borderRadius: 1, alignItems: 'center', p: 2 }}
            variant="outlined"
            component={Stack}
            spacing={2}
          >
            <SvgImage icon={DashboardCost} />
            <Typography>Total Order</Typography>
          </Card>
        </Stack>
        <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
          <Box sx={{ flex: 1 }}>
            <SvgImage icon={DummyDashboardExpenses} sx={{ width: '100%' }} />
          </Box>
          <Box sx={{ flex: 1 }}>
            <SvgImage icon={DummyDashboardRevenue} sx={{ width: '100%' }} />
          </Box>
        </Stack>
        <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
          <DoughnutChart
            title="Expenses"
            isLoading={false}
            data={[
              { date: '2001-10-10', value: 10 },
              { date: '2001-11-10', value: 20 },
              { date: '2001-12-9', value: 15 },
              { date: '2001-1-10', value: 10 },
              { date: '2001-4-10', value: 20 },
              { date: '2001-10-9', value: 15 },
            ]}
          />
          <LineChart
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
          />
        </Stack>
        <Box sx={{ p: 2 }}>
          <Typography>Dashboard</Typography>
          <NotificationButton />
          <Button
            variant="contained"
            onClick={methodDoesNotExist}
            disableElevation
          >
            This Will Create Error
          </Button>
        </Box>
        <Box sx={{ backgroundColor: 'blue', height: '400px' }}>
          <MapViewer mapboxApiAccessToken={env.MAPBOX_API_ACCESS_TOKEN} />
        </Box>
      </Stack>
    </Fragment>
  )
}

export default Dashboard
