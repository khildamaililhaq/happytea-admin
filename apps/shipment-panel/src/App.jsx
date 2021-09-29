import { Fragment } from 'react'
import { ThemeProvider } from '@sanlog/components'
import theme from '@config/theme'
import Screens from '@screens'
import { CssBaseline } from '@mui/material'

function App() {
  return (
    <Fragment>
      <CssBaseline />
      <ThemeProvider theme={theme}>
        <Screens />
      </ThemeProvider>
    </Fragment>
  )
}

export default App
