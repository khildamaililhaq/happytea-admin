/* eslint-disable react-hooks/exhaustive-deps */
import StyledPaper from '@components/StyledPaper'
import { Grid, Stack, Typography } from '@mui/material'
import React from 'react'
import TruckList from './TruckList'
import AssignmentTable from './AssignmentTable'

const titleSx = {
  fontWeight: 'bold',
  fontSize: '24px',
  marginBottom: (theme) => theme.spacing(2),
}

const Assignment = () => {
  return (
    <Stack p={2} flex={1}>
      <Typography sx={titleSx}>Assignment Pengiriman</Typography>
      <Grid container spacing={2}>
        <Grid item md={6} lg={6} xl={6}>
          <TruckList />
        </Grid>
        <Grid item md={6} lg={6} xl={6}>
          <StyledPaper>
            <Stack p={1}>
              <AssignmentTable />
            </Stack>
          </StyledPaper>
        </Grid>
      </Grid>
    </Stack>
  )
}

export default Assignment
