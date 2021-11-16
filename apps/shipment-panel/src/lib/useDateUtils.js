import { useContext } from 'react'
import { MuiPickersAdapterContext } from '@mui/lab/LocalizationProvider'

export default function useDateUtils() {
  const { utils } = useContext(MuiPickersAdapterContext)
  return utils
}
