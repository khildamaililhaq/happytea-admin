import { BeatLoader } from 'react-spinners'
import { Stack } from '@mui/material'

export default function Spinner() {
  return (
    <Stack sx={{ height: '100vh', width: '100vw' }} justifyContent="center" alignItems="center">
      <BeatLoader />
    </Stack>
  )
}
