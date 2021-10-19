import { useMemo } from 'react'

function useInputLabelProps() {
  return useMemo(() => {
    const defaultProps = {
      shrink: true,
      color: 'primary',
      sx: {
        transform: (theme) => `translate(${theme.spacing(1)}, -${theme.spacing(3)})`,
      },
    }
    return { ...defaultProps }
  }, [])
}

export default useInputLabelProps
