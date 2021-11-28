import { Typography, Box } from '@mui/material'
import TextFieldNumber from './TextFieldNumber'

function TextFieldNumberWithUnit({ unit, ...props }) {
  return (
    <TextFieldNumber
      {...props}
      thousandSeparator="."
      decimalSeparator=","
      textFieldProps={{
        InputProps: {
          endAdornment: unit ? (
            <Box sx={{ borderRadius: 1, px: 0.5, py: 0, border: '1px solid rgba(0, 0, 0, 0.15)' }}>
              <Typography component="span" sx={{ fontSize: 13, color: 'rgba(0, 0, 0, 0.675)' }}>
                {unit}
              </Typography>
            </Box>
          ) : null,
        },
      }}
    />
  )
}

export default TextFieldNumberWithUnit
