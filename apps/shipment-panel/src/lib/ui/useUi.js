import { useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { openSideNavAction, closeSideNavAction, toggleSideNavAction } from './uiSlice'

export default function useUi() {
  const dispatch = useDispatch()
  const isSideNavIsOpen = useSelector(({ ui }) => ui?.sideNavIsOpen ?? false)

  const openSideNav = useMemo(() => {
    return async () => dispatch(openSideNavAction())
  }, [dispatch])

  const closeSideNav = useMemo(() => {
    return async () => dispatch(closeSideNavAction())
  }, [dispatch])

  const toggleSideNav = useMemo(() => {
    return async () => dispatch(toggleSideNavAction())
  }, [dispatch])

  return {
    openSideNav,
    closeSideNav,
    toggleSideNav,
    isSideNavIsOpen,
  }
}
