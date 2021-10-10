import { Fragment } from 'react'
import { ThemeProvider } from '@sanlog/components'
import theme from '@config/theme'
import Screens from '@screens'
import { CssBaseline } from '@mui/material'
import { SnackbarProvider } from '@sanlog/notistack'
import { Provider as ReduxProvider } from 'react-redux'
import store from '@lib/store'
import { QueryClientProvider } from 'react-query'
import queryClient from '@lib/queryClient'

function App() {
  return (
    <Fragment>
      <CssBaseline />
      <ReduxProvider store={store}>
        <QueryClientProvider client={queryClient}>
          <ThemeProvider theme={theme}>
            <SnackbarProvider>
              <Screens />
            </SnackbarProvider>
          </ThemeProvider>
        </QueryClientProvider>
      </ReduxProvider>
    </Fragment>
  )
}

export default App
