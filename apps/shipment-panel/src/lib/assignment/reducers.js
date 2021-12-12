/* eslint-disable array-callback-return */

// import { orderManagement as transactionApi } from '@api'

export function appendAssignmentReducer(state, action) {
  const { pickups, deliveryOrderOpen, trucks } = state
  const {
    truck: { id, vin },
  } = action.payload
  const newPickups = pickups
  const newTrucks = trucks

  const truck = newTrucks.find((item) => item?.id === id)
  const indexTruck = newTrucks.indexOf(truck)

  if (indexTruck > -1) {
    newTrucks.splice(indexTruck, 1)
  }

  const pickup = {
    truck_id: id,
    vin,
    _destroy: false,
    status: 6,
    total: 0,
    pickup_plants: [
      {
        plant_id: deliveryOrderOpen[0]?.plant_id,
        estimation_qty: 0,
      },
      {
        plant_id: deliveryOrderOpen[1]?.plant_id,
        estimation_qty: 0,
      },
      {
        plant_id: deliveryOrderOpen[2]?.plant_id,
        estimation_qty: 0,
      },
      {
        plant_id: deliveryOrderOpen[3]?.plant_id,
        estimation_qty: 0,
      },
      {
        plant_id: deliveryOrderOpen[4]?.plant_id,
        estimation_qty: 0,
      },
      {
        plant_id: deliveryOrderOpen[5]?.plant_id,
        estimation_qty: 0,
      },
    ],
  }

  newPickups.push(pickup)

  state.pickups = newPickups
  state.trucks = newTrucks
}

export function setPickupsReducer(state, action) {
  const pickups = []

  action?.payload?.pickups.map((pickup) => {
    const pickup_plants = []

    pickup?.pickup_plants?.map((pickupPlant) => {
      pickup_plants.push({
        id: pickupPlant?.id,
        plant_id: pickupPlant?.plant_id,
        estimation_qty: pickupPlant?.estimation_qty || 0,
      })
    })

    pickups.push({
      id: pickup?.id,
      truck_id: pickup?.truck_id,
      vin: pickup?.truck?.vin,
      _destroy: false,
      total: pickup?.total,
      status: pickup?.status,
      pickup_plants,
    })
  })

  state.pickups = pickups
}

export function handleEstimationChangeReducer(state, action) {
  const { pickupIndex, planPickupIndex, estimation_qty } = action.payload
  state.pickups[pickupIndex].pickup_plants[planPickupIndex].estimation_qty = estimation_qty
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
