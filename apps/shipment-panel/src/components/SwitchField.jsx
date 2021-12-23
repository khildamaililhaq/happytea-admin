import { FormGroup, FormControlLabel } from '@mui/material'
import { memo, useCallback } from 'react'
import { useFormContext, useWatch } from 'react-hook-form'
import StyledSwitch from './StyledSwitch'

function SwitchField(props) {
  const {
    name,
    label,
    disabled,
    switchProps = {},
    formGroupProps = {},
    formControlLabelProps = {},
  } = props
  const { register, control, setValue } = useFormContext()
  const { ref, ...field } = register(name)
  const value = useWatch({ name, control, disabled })
  const handleChange = useCallback(() => {
    setValue(name, !value)
  }, [setValue, name, value])
  return (
    <FormGroup {...formGroupProps}>
      <FormControlLabel
        control={
          <StyledSwitch
            {...switchProps}
            checked={value}
            inputRef={ref}
            {...field}
            onChange={handleChange}
          />
        }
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
