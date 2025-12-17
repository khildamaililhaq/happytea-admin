/* eslint-disable react-hooks/exhaustive-deps */
import StyledPaper from '@components/StyledPaper'
import { Grid, Stack, Typography } from '@mui/material'
import React from 'react'
import { useParams } from 'react-router-dom'
import { Box } from '@mui/system'
import config from './config'
import DOTable from './DOTable'
import TruckList from './TruckList'
import AssignmentTable from './AssignmentTable'

const titleSx = {
  fontWeight: 'bold',
  fontSize: '24px',
  marginBottom: (theme) => theme.spacing(2),
}

const Assignment = () => {
  const { assignment_name } = useParams()
  const pageTitle = `${assignment_name.split('-')[1]} ${assignment_name.split('-')[2]}`

  return (
    <Stack p={2} flex={1}>
      <Typography sx={titleSx}>{`${config.title}  ${pageTitle}`}</Typography>
      <Grid container spacing={2}>
        <Grid item md={3.5} lg={3} xl={3}>
          <TruckList />
        </Grid>
        <Grid item md={8.5} lg={9} xl={9}>
          <StyledPaper>
            <Stack p={1}>
              <DOTable />
              <Box marginBottom={2} />
              <AssignmentTable />
            </Stack>
          </StyledPaper>
        </Grid>
      </Grid>
    </Stack>
  )
}

export default Assignment
