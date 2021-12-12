/* eslint-disable array-callback-return */
import { createSlice } from '@reduxjs/toolkit'
import {
  appendAssignmentReducer,
  removeAssignmentReducer,
  handleEstimationChangeReducer,
  setPickupsReducer,
  setDeliveryOrderOpenReducer,
  countTotalReducer,
  setTrucksReducer,
} from './reducers'

const { reducer, actions } = createSlice({
  name: 'assignment',
  initialState: {
    trucks: [],
    deliveryOrderOpen: [],
    pickups: [],
  },
  reducers: {
    setTrucks: setTrucksReducer,
    setDeliveryOrderOpen: setDeliveryOrderOpenReducer,
    setPickups: setPickupsReducer,
    appendAssignment: appendAssignmentReducer,
    removeAssignment: removeAssignmentReducer,
    handleEstimationChange: handleEstimationChangeReducer,
    countTotal: countTotalReducer,
  },
})

const {
  setTrucks,
  appendAssignment,
  removeAssignment,
  handleEstimationChange,
  setDeliveryOrderOpen,
  setPickups,
  countTotal,
} = actions
export {
  setTrucks,
  appendAssignment,
  removeAssignment,
  handleEstimationChange,
  setDeliveryOrderOpen,
  setPickups,
  countTotal,
}

export default reducer
