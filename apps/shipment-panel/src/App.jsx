import { Fragment } from 'react'
import { ThemeProvider } from '@sanlog/components'
import theme from '@config/theme'
import Screens from '@screens'
import { CssBaseline } from '@mui/material'
import LocalizationProvider from '@mui/lab/LocalizationProvider'
import AdapterDayjs from '@mui/lab/AdapterDayjs'
import { SnackbarProvider } from '@sanlog/notistack'
import { Provider as ReduxProvider } from 'react-redux'
import store from '@lib/store'
import { QueryClientProvider } from 'react-query'
import queryClient from '@lib/queryClient'
import { DiaProvider } from '@sanlog/dialog'

function App() {
  return (
    <Fragment>
      <CssBaseline />
      <ReduxProvider store={store}>
        <QueryClientProvider client={queryClient}>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <ThemeProvider theme={theme}>
              <DiaProvider>
                <SnackbarProvider>
                  <Screens />
                </SnackbarProvider>
              </DiaProvider>
            </ThemeProvider>
          </LocalizationProvider>
        </QueryClientProvider>
      </ReduxProvider>
    </Fragment>
  )
}

export default App
