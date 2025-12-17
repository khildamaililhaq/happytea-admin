import { createTheme } from '@mui/material/styles'
import { idID } from '@mui/material/locale'

const theme = createTheme(
  {
    palette: {
      primary: {
        main: '#F034FF',
      },
      success: {
        main: '#43FF34',
        contrastText: '#ffffff',
      },
      warning: {
        main: '#F44336',
        contrastText: '#ffffff',
      },
      greyish: {
        main: 'rgba(170, 170, 170, 1)',
        contrastText: 'rgba(255, 255, 255, 1)',
      },
    },
    typography: {
      fontFamily: ['Nunito', 'sans-serif'].join(','),
    },
  },
  idID
)

export default theme
