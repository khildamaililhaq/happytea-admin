import { useMemo } from 'react'

function useInputProps(props) {
  return useMemo(() => {
    const defaultProps = {
      inputProps: {
        autoComplete: 'off',
        spellCheck: 'false',
      },
      notched: false,
    }
    return { ...defaultProps, ...props }
  }, [props])
}

export default useInputProps
