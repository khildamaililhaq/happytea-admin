import { memo, createContext, useState, useContext, useEffect } from 'react'

const formLoadingContext = createContext()

const { Provider } = formLoadingContext

function FormLoadingProvider(props) {
  const [loading, set_loading] = useState(false)
  const { children, loading: value } = props

  useEffect(() => {
    let active = true
    if (active && value) {
      set_loading(value)
    }
    return () => {
      active = false
    }
  }, [value])

  return <Provider value={loading}>{children}</Provider>
}

const MemoizedFormLoadingProvider = memo(FormLoadingProvider)

MemoizedFormLoadingProvider.displayName = 'FormLoading.Provider'

export function useFormLoading() {
  return useContext(formLoadingContext)
}

export default MemoizedFormLoadingProvider
