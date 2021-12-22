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
import 'dayjs/locale/id'
import dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime'
import { TemporaryRolePermissionProvider } from '@lib/rolePermission'
// import pluralGetSet from 'dayjs/plugin/pluralGetSet'
// import toObject from 'dayjs/plugin/toObject'
// import objectSupport from 'dayjs/plugin/objectSupport'
import duration from 'dayjs/plugin/duration'

dayjs.extend(relativeTime)
// dayjs.extend(pluralGetSet)
// dayjs.extend(toObject)
// dayjs.extend(objectSupport)
dayjs.extend(duration)

function App() {
  //

  return (
    <StrictMode>
      <CssBaseline />
      <TemporaryRolePermissionProvider>
        <ReduxProvider store={store}>
          <QueryClientProvider client={queryClient}>
            <ThemeProvider theme={theme}>
              <LocalizationProvider dateAdapter={AdapterDayjs} dateLibInstance={dayjs} locale="id">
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
              </LocalizationProvider>
            </ThemeProvider>
            <ReactQueryDevtools initialIsOpen={false} />
          </QueryClientProvider>
        </ReduxProvider>
      </TemporaryRolePermissionProvider>
    </StrictMode>
  )
}

export default App
