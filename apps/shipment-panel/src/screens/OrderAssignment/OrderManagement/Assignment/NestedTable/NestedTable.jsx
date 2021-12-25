/* eslint-disable max-len */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable radix */
/* eslint-disable no-return-assign */
/* eslint-disable no-unused-vars */
import {
  countTotal,
  handleEstimationChange,
  removeAssignment,
} from '@lib/assignment/assignmentSlice'
import {
  CircularProgress,
  IconButton,
  MenuItem,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
} from '@mui/material'
import { Fragment, memo, useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { ReactComponent as TruckDeliveryIcon } from '@assets/truck-delivery.svg'
import { DeleteOutline } from '@mui/icons-material'
import { useParams, Link } from 'react-router-dom'
import sx from './sx'

const Row = memo(({ planPickups, pickupIndex }) => {
  const { id } = useParams()
  const width = '10%'
  const [values, setValues] = useState({})
  const dispatch = useDispatch()
  const { pickups } = useSelector((state) => state.assignment)
  const total = useMemo(() => {
    let sum = 0

    Object.keys(values).map((key) => (sum += values[key]))

    return sum
  }, [values])

  const onChangeEstimation = (e, planPickupIndex) => {
    const { value, name } = e.target
    setValues({ ...values, [name]: parseInt(value) })
    dispatch(
      handleEstimationChange({ pickupIndex, planPickupIndex, estimation_qty: parseInt(value), id })
    )
  }

  const handleRemoveAssignment = () => {
    dispatch(removeAssignment({ index: pickupIndex }))
  }

  useEffect(() => {
    if (total) {
      dispatch(countTotal({ index: pickupIndex, total }))
    }
  }, [total, pickupIndex])

  return (
    <Fragment>
      {planPickups.map((col, index) => (
        <Fragment key={col.id}>
          <TableCell sx={{ width }} key={col.name}>
            <TextField
              type="number"
              defaultValue={col?.estimation_qty}
              inputProps={{ min: 0 }}
              name={`plan_pickups[${index}].estimation_qty`}
              onChange={(evt) => onChangeEstimation(evt, index)}
              size="small"
            />
          </TableCell>
        </Fragment>
      ))}
      <TableCell sx={{ width }}>0</TableCell>
      <TableCell sx={{ width }}>{pickups[pickupIndex].total}</TableCell>
      <TableCell sx={{ width }}>
        <TextField
          select
          label="Status"
          fullWidth
          size="small"
          defaultValue={pickups[pickupIndex].status}
        >
          <MenuItem value={1}>Not Full</MenuItem>
          <MenuItem value={6}>Full</MenuItem>
        </TextField>
      </TableCell>
      <TableCell sx={{ width }}>
        <Stack direction="row" alignItems="center">
          <IconButton
            component={Link}
            to={`/app/order-assignment/order/shipment/${pickups[pickupIndex].truck_id}`}
          >
            <TruckDeliveryIcon />
          </IconButton>
          <IconButton onClick={handleRemoveAssignment}>
            <DeleteOutline color="primary" />
          </IconButton>
        </Stack>
      </TableCell>
    </Fragment>
  )
})

const NestedTable = ({ columns, loading }) => {
  const { pickups } = useSelector((state) => state.assignment)
  return (
    <TableContainer sx={sx.tableContainer}>
      <Table sx={sx.table}>
        <TableHead sx={sx.tableHead}>
          <TableRow>
            {columns.map((item) => (
              <TableCell sx={sx.cell} key={item.accessor}>
                {item.Header}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {loading && (
            <TableRow>
              <TableCell sx={{ width: '100%', textAlign: 'center' }} colSpan={10}>
                <CircularProgress size={24} />
              </TableCell>
            </TableRow>
          )}
          {pickups.map((pickup, index) => (
            <TableRow key={pickup?.truck_id} style={{ display: pickup?._destroy ? 'none' : '' }}>
              <TableCell sx={{ width: '15%' }}>{pickup?.vin}</TableCell>
              <Row planPickups={pickup?.pickup_plants || []} pickupIndex={index} />
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  )
}

export default memo(NestedTable)
