import { createTheme } from '@mui/material/styles'
import { red as primary_main } from '@mui/material/colors'

const theme = createTheme({
  palette: {
    primary: {
      main: primary_main[800],
    },
  },
  typography: {
    fontFamily: ['Nunito', 'sans-serif'].join(','),
  },
})

export default theme
