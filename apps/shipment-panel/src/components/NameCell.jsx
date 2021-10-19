import { Stack, Avatar } from '@mui/material'

const NameCell = (...[cellProps]) => {
  const { value } = cellProps
  return (
    <Stack direction="row" sx={{ alignItems: 'center' }} spacing={1}>
      <Avatar sx={{ width: 30, height: 30, fontSize: 12 }}>
        {`${value}`
          .split(' ')
          .map((v) => v[0])
          .join('')}
      </Avatar>
      <span>{value}</span>
    </Stack>
  )
}

export default NameCell
