import { Fragment, memo, useMemo } from 'react'
import { TextField } from '@mui/material'
import { Email as EmailIcon, Check as CheckIcon } from '@mui/icons-material'
import useInputLabelProps from '@lib/useInputLabelProps'
import { Controller, useFormContext, useFormState } from 'react-hook-form'
import sx from './sx'

function EmailInput(props) {
  const { disabled } = props
  const { control, trigger } = useFormContext()
  const { isDirty, isValid } = useFormState({ control })
  const valid = useMemo(() => isDirty && isValid, [isDirty, isValid])
  const InputLabelProps = useInputLabelProps()

  return (
    <Fragment>
      <Controller
        name="email"
        control={control}
        render={({ field }) => (
          <Fragment>
            <TextField
              disabled={disabled}
              margin="normal"
              required
              fullWidth
              autoComplete="off"
              autoFocus
              inputRef={field.ref}
              InputLabelProps={InputLabelProps}
              InputProps={{
                inputProps: {
                  spellCheck: false,
                },
                notched: false,
                startAdornment: (
                  <Fragment>
                    <EmailIcon color={disabled ? 'disabled' : 'primary'} sx={sx.start_adornment} />
                  </Fragment>
                ),
                endAdornment: (
                  <Fragment>
                    {valid && (
                      <CheckIcon color={disabled ? 'disabled' : 'primary'} sx={sx.end_adornment} />
                    )}
                  </Fragment>
                ),
              }}
              onChange={(e) => {
                field.onChange(e?.target?.value)
                trigger('email')
              }}
            />
          </Fragment>
        )}
      />
    </Fragment>
  )
}

export default memo(EmailInput)
