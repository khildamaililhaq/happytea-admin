/* eslint-disable no-unused-vars */
import { memo, useMemo, Fragment, useState } from 'react'
import { useFormContext, useController, useFormState } from 'react-hook-form'
import { Box, Stack, Typography, Paper } from '@mui/material'
import useDeepCompareEffect from 'use-deep-compare-effect'
import { PhotoCamera as PhotoCameraIcon } from '@mui/icons-material'
import flat from 'flat'

function FileInput(props) {
  const { name } = props

  const { control } = useFormContext()
  const { errors } = useFormState()
  const flattenErrors = flat(errors)

  const _error_message = flattenErrors[`${name}.message`]

  const [display, setDisplay] = useState()

  const {
    field: { ref, onChange, ...restFieldProps },
  } = useController({ name, control })

  const handleChange = useMemo(
    () => (e) => {
      onChange(e.target?.files?.[0])
    },
    [onChange]
  )

  useDeepCompareEffect(() => {
    const { value } = restFieldProps
    if (value?.type) {
      const reader = new FileReader()
      reader.onload = (() => {
        return (e) => {
          setDisplay(e?.target?.result)
        }
      })(value)
      reader.readAsDataURL(value)
    } else if (value) {
      setDisplay(value)
    }
  }, [restFieldProps])

  const sx = {
    outerBox: {
      borderRadius: '50%',
      position: 'relative',
      width: '200px',
      height: '200px',
      borderWidth: '1px',
      borderColor: (theme) => (_error_message ? 'red' : theme.palette.grey[400]),
      borderStyle: 'dashed',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      p: 1,
      '& [type="file"]': {
        position: 'absolute',
        width: '100%',
        height: '100%',
        opacity: 0,
      },
    },
    boxImage: {
      width: 200,
      height: 200,
      objectFit: 'cover',
      flex: 1,
      borderRadius: '50%',
      border: 'none',
      backgroundColor: 'rgba(255,255,255,1)',
    },
    cropBox: {
      borderRadius: '50%',
      width: '100%',
      height: '100%',
      flex: 1,
      display: 'flex',
      overflow: 'hidden',
      border: 'none',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: 'rgba(0,0,0,0.1)',
    },
  }

  return (
    <Fragment>
      <Paper
        sx={{
          flex: 1,
          borderRadius: 3,
          height: 400,
          alignItems: 'center',
          justifyContent: 'center',
        }}
        component={Stack}
        variant="outlined"
      >
        <Box sx={sx.outerBox}>
          <Box sx={sx.cropBox}>
            {display && !_error_message ? (
              <Box component="img" src={display} sx={sx.boxImage} />
            ) : (
              <Stack sx={{ justifyContent: 'center', alignItems: 'center' }}>
                <PhotoCameraIcon fontSize="large" />
                <Typography>Unggah Foto</Typography>
              </Stack>
            )}
          </Box>
          <input type="file" onChange={handleChange} multiple={false} />
        </Box>
        <Box sx={{ px: 5, pt: 2 }}>
          <Typography
            sx={{ fontSize: 14, textAlign: 'center', ...(_error_message ? { color: 'red' } : {}) }}
          >
            Diizinkan *.jpeg, *.jpg, *.png, *.gif
          </Typography>
          <Typography
            sx={{ fontSize: 14, textAlign: 'center', ...(_error_message ? { color: 'red' } : {}) }}
          >
            Ukuran maksimal 3.1 MB
          </Typography>
        </Box>
      </Paper>
    </Fragment>
  )
}

export default memo(FileInput)
