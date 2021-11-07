import { useFormContext, useWatch } from 'react-hook-form'

function CustomerPicField(props) {
  const { disabled } = props
  const { control, register } = useFormContext()
  const { ref, ...field } = register('users')
  const value = useWatch({ name: 'users', control, disabled })

  return <input type="hidden" {...field} value={value} />
}

export default CustomerPicField
