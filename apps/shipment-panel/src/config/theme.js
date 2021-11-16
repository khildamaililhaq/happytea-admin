import { createTheme } from '@mui/material/styles'
import { red } from '@mui/material/colors'
import { idID } from '@mui/material/locale'

const theme = createTheme(
  {
    palette: {
      primary: {
        main: red[800],
      },
    },
    typography: {
      fontFamily: ['Nunito', 'sans-serif'].join(','),
    },
  },
  idID
)

export default theme
