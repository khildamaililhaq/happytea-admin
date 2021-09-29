import { ThemeProvider as BaseThemeProvider } from '@mui/material/styles'

function ThemeProvider(props) {
  return <BaseThemeProvider {...props} />
}

export default ThemeProvider
