import { memo, useMemo, Fragment, useState } from 'react'
import { useFormContext, useController } from 'react-hook-form'
import { Box } from '@mui/material'
import useDeepCompareEffect from 'use-deep-compare-effect'

function FileInput(props) {
  const { name } = props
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

  return (
    <Fragment>
      <Box
        sx={{
          borderRadius: 1,
          position: 'relative',
          width: '200px',
          height: '200px',
          borderWidth: '1px',
          borderColor: (theme) => theme.palette.grey[400],
          borderStyle: 'solid',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          p: (theme) => theme.spacing(1),
          '& [type="file"]': {
            position: 'absolute',
            width: '100%',
            height: '100%',
            opacity: 0,
          },
        }}
      >
        <Box
          component="img"
          src={display}
          sx={{ width: '100%', height: '100%', objectFit: 'contain' }}
        />
        <input type="file" onChange={handleChange} multiple={false} />
      </Box>
    </Fragment>
  )
}

export default memo(FileInput)
