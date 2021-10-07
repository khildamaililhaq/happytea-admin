/* eslint-disable indent */
/* eslint-disable no-unused-vars */

import {
  Box,
  Button,
  Divider,
  Grid,
  Paper,
  Stack,
  Typography,
  Grow,
} from '@mui/material'
import { useMemo, useRef, useEffect, memo } from 'react'
import useToggle from '@lib/hooks/useToggle'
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
} from 'chart.js'
import dayjs from 'dayjs'
import { BeatLoader } from 'react-spinners'

import { ShowChart, Equalizer } from '@mui/icons-material'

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
  Tooltip
)

function ChartCard(props) {
  const { data, title, isLoading } = props
  const ctxRef = useRef(null)
  const chartRef = useRef(null)
  const [isLine, toggleIsLine] = useToggle(true)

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
        type: isLine ? 'line' : 'bar',
        data: {
          labels: formatedData.label,
          datasets: [
            {
              data: formatedData.data,
              backgroundColor: 'rgba(255, 99, 132, 0.5)',
              borderWidth: isLine ? 3 : 0,
              cubicInterpolationMode: 'monotone',
            },
          ],
        },
        options: {
          responsive: true,
          scales: {
            y: {
              ticks: {
                callback: (val, index) => `Rp. ${val}`,
              },
            },
          },
          plugins: {
            legend: {
              display: false,
            },
            tooltip: {
              callbacks: {
                label: ({ raw }) => `Rp. ${raw}`,
                title: (...[[{ label }]]) => `${label} Mei`,
              },
            },
          },
        },
      })
    }
    return () => {
      if (chartRef.current) {
        chartRef.current.destroy()
      }
      chartRef.current = null
    }
  }, [title, isLine, formatedData])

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
                color: (theme) => theme.palette.grey[100],
                fontWeight: 600,
                fontSize: 24,
                flex: 1,
              },
            }}
          >
            {title}
          </Typography>
          <Button
            variant="outlined"
            size="small"
            startIcon={isLine ? <ShowChart /> : <Equalizer />}
            onClick={toggleIsLine}
          >
            {isLine ? 'Line' : 'Bar'}
          </Button>
        </Stack>
        <Divider />
        <Stack
          justifyContent="center"
          alignItems="center"
          sx={{ '&': { p: (theme) => theme.spacing(3) } }}
        >
          {/* {isLoading && (
            <Box sx={{ '&': { alignSelf: 'center' } }}>
              <BeatLoader />
            </Box>
          )} */}
          <Grow in={!isLoading}>
            <Box
              ref={ctxRef}
              component="canvas"
              sx={{ width: '100%', height: '100%' }}
            />
          </Grow>
        </Stack>
      </Paper>
    </Grid>
  )
}

export default memo(ChartCard)
