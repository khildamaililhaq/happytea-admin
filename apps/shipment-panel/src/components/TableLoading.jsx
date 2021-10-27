import { memo, createContext, useState, useContext } from 'react'

const defaultValue = false

const tableLoadingContext = createContext([defaultValue, () => defaultValue])

const { Provider } = tableLoadingContext

function TableLoadingProvider(props) {
  const [loading, set_loading] = useState(defaultValue)
  const { children } = props
  return <Provider value={[loading, set_loading]}>{children}</Provider>
}

const MemoizedTableLoadingProvider = memo(TableLoadingProvider)

MemoizedTableLoadingProvider.displayName = 'TableLoading.Provider'

export function useTableLoading() {
  return useContext(tableLoadingContext)
}

export default MemoizedTableLoadingProvider
