import { memo, useMemo, Fragment, useState } from 'react'
import { useFormContext, useController } from 'react-hook-form'
import { Box, Stack, Typography } from '@mui/material'
import useDeepCompareEffect from 'use-deep-compare-effect'
import { PhotoCamera as PhotoCameraIcon } from '@mui/icons-material'

function FileInput(props) {
  const { name, label } = props

  const { control } = useFormContext()

  const [display, setDisplay] = useState()

  const {
    field: { ref, onChange, ...restFieldProps },
  } = useController({ name, control })

  const handleChange = useMemo(
    () =>
      (...[{ target }]) => {
        onChange(target?.files?.[0])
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
      borderColor: (theme) => theme.palette.grey[400],
      borderStyle: 'dashed',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      p: 1,
      // p: (theme) => theme.spacing(1),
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
      // p: 1,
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
    label: {
      fontSize: 22,
      fontWeight: 'bold',
      marginBottom: 2,
    },
  }

  return (
    <Fragment>
      {label && <Typography sx={sx.label}>{label}</Typography>}
      <Box sx={sx.outerBox}>
        <Box sx={sx.cropBox}>
          {display ? (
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
      {/* <input type="file" onChange={handleChange} multiple={false} />
      <Box component="img" src={display ?? image} /> */}
    </Fragment>
  )
}

export default memo(FileInput)
