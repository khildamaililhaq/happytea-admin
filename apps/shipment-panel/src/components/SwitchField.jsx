import { Switch, FormGroup, FormControlLabel } from '@mui/material'
import { memo } from 'react'
import { useFormContext, useWatch } from 'react-hook-form'

function SwitchField(props) {
  const {
    name,
    label,
    disabled,
    switchProps = {},
    formGroupProps = {},
    formControlLabelProps = {},
  } = props
  const { register, control } = useFormContext()
  const { ref, ...field } = register(name)
  const value = useWatch({ name, control, disabled })
  return (
    <FormGroup {...formGroupProps}>
      <FormControlLabel
        control={<Switch {...switchProps} checked={value} inputRef={ref} {...field} />}
        label={label}
        disabled={disabled}
        {...formControlLabelProps}
      />
    </FormGroup>
  )
}

const MemoizedSwitchField = memo(SwitchField)

MemoizedSwitchField.displayName = 'SwitchField'

export default MemoizedSwitchField
