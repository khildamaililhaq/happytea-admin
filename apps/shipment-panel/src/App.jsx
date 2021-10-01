import { Fragment } from 'react'
import { ThemeProvider } from '@sanlog/components'
import theme from '@config/theme'
import Screens from '@screens'
import { CssBaseline } from '@mui/material'
import { SnackbarProvider } from '@sanlog/notistack'
import { Provider as ReduxProvider } from 'react-redux'
import store from '@lib/store'

function App() {
  return (
    <Fragment>
      <ReduxProvider store={store}>
        <CssBaseline />
        <ThemeProvider theme={theme}>
          <SnackbarProvider>
            <Screens />
          </SnackbarProvider>
        </ThemeProvider>
      </ReduxProvider>
    </Fragment>
  )
}

export default App
