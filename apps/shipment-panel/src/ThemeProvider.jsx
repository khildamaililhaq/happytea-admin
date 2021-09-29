import {
  createTheme,
  ThemeProvider as BaseThemeProvider,
} from '@mui/material/styles'
import { red } from '@mui/material/colors'

const theme = createTheme({
  palette: {
    primary: {
      main: red[500],
    },
  },
})

function ThemeProvider(props) {
  return <BaseThemeProvider theme={theme} {...props} />
}

export default ThemeProvider
