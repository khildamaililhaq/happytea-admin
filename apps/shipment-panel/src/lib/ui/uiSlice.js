import { createSlice } from '@reduxjs/toolkit'

const { reducer, actions } = createSlice({
  name: 'ui',
  initialState: {
    sideNavIsOpen: false,
  },
  reducers: {
    openSideNavAction: (state) => ({ ...state, sideNavIsOpen: true }),
    closeSideNavAction: (state) => ({ ...state, sideNavIsOpen: false }),
    toggleSideNavAction: ({ sideNavIsOpen, state }) => ({
      ...state,
      sideNavIsOpen: !sideNavIsOpen,
    }),
  },
})

const { openSideNavAction, closeSideNavAction, toggleSideNavAction } = actions
export { openSideNavAction, closeSideNavAction, toggleSideNavAction }

export default reducer
