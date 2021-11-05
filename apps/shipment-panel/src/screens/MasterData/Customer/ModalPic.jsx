/* eslint-disable no-unused-vars */
import { Fragment, memo, useState } from 'react'
import ModalButton from '@components/ModalButton'
import { Dialog, DialogTitle, DialogContent, Button, DialogActions, Grid } from '@mui/material'
import TextField from '@components/TextField'
import { FormProvider, useForm } from 'react-hook-form'

function ModalPic(props) {
  const { onSave: saveToParent } = props
  const [open, setOpen] = useState(false)

  const formMethods = useForm()

  const handleClickOpen = () => {
    setOpen(true)
  }

  const handleClose = () => {
    setOpen(false)
  }

  const handleSave = () => {
    formMethods.handleSubmit((d) => {
      saveToParent(d)
    })()
  }

  return (
    <Fragment>
      <ModalButton label="Tambah PIC" onClick={handleClickOpen} />
      <Dialog
        maxWidth="sm"
        open={open}
        onClose={handleClose}
        PaperProps={{ sx: { borderRadius: 4 }, variant: 'outlined' }}
      >
        <FormProvider {...formMethods}>
          <DialogTitle>Tambah Customer PIC Baru</DialogTitle>
          <DialogContent dividers>
            <Grid container rowSpacing={2} columnSpacing={2}>
              <Grid item xs={12}>
                <TextField name="name" label="Nama Lengkap" />
              </Grid>
              <Grid item xs={6}>
                <TextField name="email" label="Email" />
              </Grid>
              <Grid item xs={6}>
                <TextField name="phone" label="No Handphone" />
              </Grid>
              <Grid item xs={6}>
                <TextField name="password" label="Kata Sandi" />
              </Grid>
              {/* <Grid item xs={6}>
                <TextField name="password_confirm" label="Konfirmasi Kata Sandi" />
              </Grid> */}
            </Grid>
          </DialogContent>
          <DialogActions sx={{ px: 4, py: 2 }}>
            <Button color="primary" variant="text" disableElevation onClick={handleClose}>
              Batal
            </Button>
            <Button color="primary" variant="contained" disableElevation onClick={handleSave}>
              Simpan
            </Button>
          </DialogActions>
        </FormProvider>
      </Dialog>
    </Fragment>
  )
}

export default memo(ModalPic)
