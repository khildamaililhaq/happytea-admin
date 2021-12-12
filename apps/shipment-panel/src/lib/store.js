import { configureStore, combineReducers } from '@reduxjs/toolkit'
// import * as Sentry from '@sentry/react'
// import env from '@config/env'
import auth from './auth/authSlice'
import ui from './ui/uiSlice'
import assignment from './assignment/assignmentSlice'

// const sentryReduxEnhancer = Sentry.createReduxEnhancer({})

const rootReducer = combineReducers({
  auth,
  ui,
  assignment,
})

const store = configureStore({
  reducer: rootReducer,
  devTools: true,
  middleware: (getDefaultMiddleware) => getDefaultMiddleware(),
})

export default store
