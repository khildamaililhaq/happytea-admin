import { StrictMode } from 'react'
import { ThemeProvider } from '@sanlog/components'
import theme from '@config/theme'
import Screens from '@screens'
import { BrowserRouter } from 'react-router-dom'
import { CssBaseline } from '@mui/material'
import LocalizationProvider from '@mui/lab/LocalizationProvider'
import AdapterDayjs from '@mui/lab/AdapterDayjs'
import { SnackbarProvider } from '@sanlog/notistack'
import { Provider as ReduxProvider } from 'react-redux'
import store from '@lib/store'
import { QueryClientProvider } from 'react-query'
import queryClient from '@lib/queryClient'
import { DiaProvider } from '@sanlog/dialog'
import AuthGateway from '@lib/auth/AuthGateway'
import HtmlHeader from '@components/HtmlHeader'
import { ReactQueryDevtools } from 'react-query/devtools'

function App() {
  return (
    <StrictMode>
      <CssBaseline />
      <ReduxProvider store={store}>
        <QueryClientProvider client={queryClient}>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <ThemeProvider theme={theme}>
              <BrowserRouter>
                <HtmlHeader />
                <AuthGateway>
                  <DiaProvider>
                    <SnackbarProvider>
                      <Screens />
                    </SnackbarProvider>
                  </DiaProvider>
                </AuthGateway>
              </BrowserRouter>
            </ThemeProvider>
          </LocalizationProvider>
          <ReactQueryDevtools initialIsOpen={false} />
        </QueryClientProvider>
      </ReduxProvider>
    </StrictMode>
  )
}

export default App
