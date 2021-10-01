import { useSnackbar } from '@sanlog/notistack'
import { Button } from '@mui/material'

const NotificationButton = () => {
  const { enqueueSnackbar } = useSnackbar()

  const handleClick = () => {
    enqueueSnackbar('I love hooks')
  }

  return <Button onClick={handleClick}>Show snackbar</Button>
}

export default NotificationButton
