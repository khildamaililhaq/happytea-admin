import { memo } from 'react'
import { useFormContext, useWatch } from 'react-hook-form'

function Mirror(props) {
  const { name } = props
  const { control, register } = useFormContext()
  const { ref, ...field } = register(name)
  const value = useWatch({ name, control })

  return <input ref={ref} type="hidden" {...field} value={value} />
}

const MemoizedMirror = memo(Mirror)

MemoizedMirror.displayName = 'Mirror'

export default MemoizedMirror
