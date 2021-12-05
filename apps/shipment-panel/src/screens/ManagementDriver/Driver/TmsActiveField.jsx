import { FormGroup, FormControlLabel, Checkbox, Grid } from '@mui/material'
import { useMemo } from 'react'
import { useWatch, useFormContext } from 'react-hook-form'

function TmsActiveField(props) {
  const { disabled } = props

  const name = 'tms_active'
  const { control, register, setValue } = useFormContext()
  const value = useWatch({ name, control })
  const { ref } = register(name)

  const handleChange = useMemo(() => () => setValue(name, !value), [setValue, value])

  return (
    <Grid xs={12} item>
      <FormGroup>
        <FormControlLabel
          control={
            <Checkbox
              inputRef={ref}
              onChange={handleChange}
              checked={!!value}
              disabled={disabled}
            />
          }
          label="Aktifasi Akun TMS "
        />
      </FormGroup>
    </Grid>
  )
}

export default TmsActiveField
