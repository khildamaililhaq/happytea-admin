import { Box, Button, Divider, Paper, Stack, Typography, IconButton, Tooltip } from '@mui/material'
import { memo } from 'react'
import { useHistory } from 'react-router-dom'
import { FormProvider } from 'react-hook-form'
import { Close as CloseIcon, Save as SaveIcon, Delete as DeleteIcon } from '@mui/icons-material'

function Form(props) {
  const { children, title, onSubmit, onDelete, ...methods } = props
  const { goBack } = useHistory()
  const { handleSubmit } = methods
  return (
    <FormProvider {...methods}>
      <Box sx={{ p: 2 }} component="form" onSubmit={handleSubmit(onSubmit)}>
        <Paper variant="outlined" square>
          <Stack sx={{ p: 2 }} direction="row">
            <Typography variant="h6" sx={{ flex: 1 }}>
              {title}
            </Typography>
            <Tooltip title="Kembali">
              <IconButton size="small" sx={{ alignSelf: 'flex-end' }} onClick={goBack}>
                <CloseIcon />
              </IconButton>
            </Tooltip>
          </Stack>
          <Divider />
          {children}
          <Divider />
          <Stack sx={{ p: 2 }} justifyContent="flex-end" direction="row" spacing={2}>
            <Button
              color="primary"
              variant="contained"
              disableElevation
              type="submit"
              startIcon={<SaveIcon />}
            >
              Simpan
            </Button>
            {onDelete && typeof onDelete === 'function' && (
              <Button
                color="primary"
                variant="outlined"
                disableElevation
                onClick={onDelete}
                startIcon={<DeleteIcon />}
              >
                Hapus
              </Button>
            )}
          </Stack>
        </Paper>
      </Box>
    </FormProvider>
  )
}

export default memo(Form)
