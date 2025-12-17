/* eslint-disable array-callback-return */

// import { orderManagement as transactionApi } from '@api'

export function appendAssignmentReducer(state, action) {
  const { pickups, trucks } = state
  const {
    truck: { id, name, remain, variant },
  } = action.payload
  const newPickups = pickups
  const newTrucks = trucks

  const truck = newTrucks.find((item) => item?.id === id)
  const indexTruck = newTrucks.indexOf(truck)

  if (indexTruck > -1) {
    newTrucks.splice(indexTruck, 1)
  }

  const pickup = {
    order_item_id: id,
    name,
    _destroy: false,
    qty: remain,
    remain,
    variant,
  }

  newPickups.push(pickup)

  state.pickups = newPickups
  state.trucks = newTrucks
}

export function setPickupsReducer(state, action) {
  const pickups = []

  action?.payload?.delivery_items_attributes.map((pickup) => {
    pickups.push({
      _destroy: false,
      ...pickup,
    })
  })

  state.pickups = pickups
}

export function handleEstimationChangeReducer(state, action) {
  const { pickupIndex, qty } = action.payload
  state.pickups[pickupIndex].qty = qty
}

export const removeAssignmentReducer = (state, action) => {
  const { index } = action.payload
  state.pickups[index]._destroy = true
}

export function setDeliveryOrderOpenReducer(state, action) {
  state.deliveryOrderOpen = action.payload
}

export function countTotalReducer(state, action) {
  const { index, total } = action.payload
  state.pickups[index].total = total
}

export function setTrucksReducer(state, action) {
  state.trucks = action.payload
}
