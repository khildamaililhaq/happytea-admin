import { createTheme } from '@mui/material/styles'
import { red } from '@mui/material/colors'

const theme = createTheme({
  palette: {
    primary: {
      main: red[800],
    },
  },
  typography: {
    fontFamily: ['Nunito', 'sans-serif'].join(','),
  },
})

export default theme
