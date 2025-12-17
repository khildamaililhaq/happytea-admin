/* eslint-disable react/destructuring-assignment */
import React, { memo } from 'react'
import { useRouteMatch, useHistory } from 'react-router-dom'
import AssignmentReturnedIcon from '@mui/icons-material/AssignmentReturned'
// import { useMutation } from 'react-query'
import { LoadingButton } from '@mui/lab'
// import { orderManagement as transactionApi } from '@api'

const AssignmentButton = (props) => {
  const { path } = useRouteMatch()
  const { original } = props?.row
  const history = useHistory()

  const splitDesination = original.destination_name.split(' ')
  const assignmentPathName = `${splitDesination.join('-')}`

  // const mutation = useMutation(
  //   ['create-assignment', original?.id],
  //   (id) => transactionApi.createAssignment({ delivery_order_id: id }),
  //   {
  //     onSuccess: (res) => {
  //       if (res.status === 200) {
  //         const { id } = res?.data

  //         history.push(`${path}/${original?.id}/${assignmentPathName}/${id}`)
  //       }
  //     },
  //   }
  // )

  const handleClickAssignment = () =>
    history.push(`${path}/${assignmentPathName.toLowerCase()}/${original?.id}`)

  return (
    <LoadingButton
      onClick={handleClickAssignment}
      variant="outlined"
      startIcon={<AssignmentReturnedIcon />}
      // disabled={mutation.isLoading}
      // loading={mutation.isLoading}
    >
      Assignment
    </LoadingButton>
  )
}

export default memo(AssignmentButton)
