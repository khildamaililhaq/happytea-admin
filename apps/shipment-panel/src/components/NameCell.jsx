import { Stack, Avatar } from '@mui/material'

const NameCell = (...[cellProps]) => {
  const { value } = cellProps

  const sx = {
    stack: { alignItems: 'center' },
    avatar: { width: 30, height: 30, fontSize: 12 },
  }

  return (
    <Stack direction="row" sx={sx.stack} spacing={1}>
      <Avatar sx={sx.avatar}>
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
