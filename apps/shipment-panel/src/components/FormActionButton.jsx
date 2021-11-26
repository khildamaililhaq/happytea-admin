import { Stack } from '@mui/material'
import { Button } from '@sanlog/components'
import React, { memo } from 'react'
import { useHistory } from 'react-router'

const FormActionButton = () => {
  const { goBack } = useHistory()
  return (
    <Stack sx={{ p: 2 }} justifyContent="flex-end" direction="row" spacing={2}>
      <Button
        sx={{ borderRadius: (theme) => theme.spacing(1), color: 'gray' }}
        disableElevation
        onClick={goBack}
      >
        Kembali
      </Button>
      <Button
        sx={{ borderRadius: (theme) => theme.spacing(1) }}
        color="success"
        variant="contained"
        disableElevation
        type="submit"
      >
        Simpan
      </Button>
    </Stack>
  )
}

export default memo(FormActionButton)
