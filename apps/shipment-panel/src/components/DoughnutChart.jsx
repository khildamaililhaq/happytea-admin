/* eslint-disable indent */
import { Box, Divider, Grid, Paper, Stack, Typography, Grow } from '@mui/material'
import { useMemo, useRef, useEffect, memo } from 'react'
import {
  ArcElement,
  BarController,
  BarElement,
  CategoryScale,
  Chart,
  Decimation,
  Filler,
  Legend,
  LinearScale,
  LineController,
  LineElement,
  LogarithmicScale,
  PointElement,
  TimeScale,
  TimeSeriesScale,
  Title,
  Tooltip,
  DoughnutController,
} from 'chart.js'
import dayjs from 'dayjs'

Chart.register(
  ArcElement,
  BarController,
  BarElement,
  CategoryScale,
  Decimation,
  Filler,
  Legend,
  LinearScale,
  LineController,
  LineElement,
  LogarithmicScale,
  PointElement,
  TimeScale,
  TimeSeriesScale,
  Title,
  Tooltip,
  DoughnutController
)

function ChartCard(props) {
  const { data, title, isLoading } = props
  const ctxRef = useRef(null)
  const chartRef = useRef(null)

  const formatedData = useMemo(() => {
    return data && data.length > 0
      ? data.reduce(
          (prev, { date, value }) => {
            return {
              label: [...prev.label, dayjs(date).format('D')],
              data: [...prev.data, value || 0],
            }
          },
          { label: [], data: [] }
        )
      : []
  }, [data])

  useEffect(() => {
    if (ctxRef.current && !chartRef.current) {
      chartRef.current = new Chart(ctxRef.current, {
        type: 'doughnut',
        data: {
          labels: ['Red', 'Blue', 'Yellow', 'None'],
          datasets: [
            {
              label: 'My First Dataset',
              data: [300, 50, 100, 80],
              backgroundColor: [
                'rgb(255, 99, 132)',
                'rgb(54, 162, 235)',
                'rgb(255, 205, 86)',
                'rgb(243, 245, 248)',
              ],
              hoverOffset: 4,
            },
            {
              label: 'My First Datset',
              labels: ['Red', 'Blue', 'Yellow', 'A'],
              data: [300, 50, 100, 22],
              backgroundColor: [
                'rgb(255, 99, 132)',
                'rgb(54, 162, 235)',
                'rgb(255, 205, 86)',
                'rgb(243, 245, 248)',
              ],
              hoverOffset: 4,
            },
          ],
        },
        options: {
          responsive: true,
          plugins: {
            legend: {
              display: false,
              position: 'right',
              labels: {
                boxWidth: 20,
                boxHeight: 20,
                borderRadius: 20,
                usePointStyle: true,
              },
            },
            title: {
              display: false,
              text: 'Expenses',
              align: 'center',
            },
          },
          cutout: '75%',
        },
        plugins: [
          {
            id: 'text',
            beforeDraw(chart) {
              const { width } = chart
              const { height } = chart
              const { ctx } = chart

              ctx.restore()
              const fontSize = (height / 114).toFixed(2)
              ctx.font = `${fontSize}em sans-serif`
              ctx.textBaseline = 'middle'

              const text = '75%'
              const textX = Math.round((width - ctx.measureText(text).width) / 2)
              const textY = height / 2

              ctx.fillText(text, textX, textY)
              ctx.save()
            },
          },
        ],
      })
    }
    return () => {
      if (chartRef.current) {
        chartRef.current.destroy()
      }
      chartRef.current = null
    }
  }, [title, formatedData])

  return (
    <Grid item xs={12} md={6}>
      <Paper
        sx={{
          borderRadius: (theme) => theme.spacing(1),
        }}
        variant="outlined"
      >
        <Stack
          direction="row"
          justifyContent="center"
          alignItems="center"
          sx={{
            '&': {
              px: (theme) => theme.spacing(3),
              py: (theme) => theme.spacing(2),
            },
          }}
        >
          <Typography
            sx={{
              '&': {
                color: (theme) => theme.palette.grey[600],
                fontWeight: 600,
                fontSize: 24,
                flex: 1,
              },
            }}
          >
            {title}
          </Typography>
          {/* <Button
            variant="outlined"
            size="small"
            startIcon={isLine ? <ShowChart /> : <Equalizer />}
            onClick={toggleIsLine}
          >
            {isLine ? 'Line' : 'Bar'}
          </Button> */}
        </Stack>
        <Divider />
        <Stack
          justifyContent="center"
          alignItems="center"
          direction="row"
          sx={{ '&': { p: (theme) => theme.spacing(3) } }}
        >
          {/* {isLoading && (
            <Box sx={{ '&': { alignSelf: 'center' } }}>
              <BeatLoader />
            </Box>
          )} */}
          <Box sx={{ flex: 1, width: '50%' }}>
            <Grow in={!isLoading}>
              <Box
                ref={ctxRef}
                component="canvas"
                sx={{
                  width: '100%',
                  height: '100%',
                  maxHeight: '265px',
                }}
              />
            </Grow>
          </Box>
          <Box sx={{ flex: 1, width: '50%' }}>
            <Typography>Legend</Typography>
          </Box>
        </Stack>
      </Paper>
    </Grid>
  )
}

export default memo(ChartCard)
