import { createSlice } from '@reduxjs/toolkit'

const { reducer, actions } = createSlice({
  name: 'auth',
  initialState: {
    boot: false,
    hydrated: true,
    isLoggedIn: false,
    user: {},
    menus: [],
  },
  reducers: {
    logInAction: (state, { payload }) => ({
      ...state,
      isLoggedIn: true,
      user: payload,
      menus: payload?.menus,
    }),
    logOutAction: (state) => ({ ...state, isLoggedIn: false, menus: [] }),
    loadingAction: (state, { payload }) => ({ ...state, isLoading: payload }),
    bootAction: (state) => ({ ...state, boot: true }),
  },
})

const { logInAction, logOutAction, bootAction } = actions
export { logInAction, logOutAction, bootAction }

export default reducer
