import { Grid, Stack, Divider, Typography } from '@mui/material'
import { memo } from 'react'
import TextFieldNumber from '@components/TextFieldNumber'
import { enums } from '@api'
import SelectField from '@components/SelectField'
import config from './config'

const sx = {
  container: {
    padding: '24px',
  },
}

function Fields(props) {
  const { disabled = false } = props
  return (
    <Stack direction="row" sx={sx.container}>
      <Stack flex={1}>
        <Grid rowSpacing={4} columnSpacing={1} container>
          <Grid xs={12} md={12} lg={12} item>
            <Typography>Pengaturan Bonus</Typography>
          </Grid>
          <Grid xs={12} md={6} lg={4} item>
            <TextFieldNumber name="bonus_count" label="Jumlah Bonus" disabled={disabled} />
          </Grid>
          <Grid xs={12} md={6} lg={4} item>
            <TextFieldNumber
              name="bonus_minimum_order"
              label="Pada Kelipatan"
              disabled={disabled}
            />
          </Grid>
          <Grid xs={12} md={6} lg={4} item>
            <SelectField
              name="default_bonus_id"
              label="Varian Rasa"
              disabled={disabled}
              api={enums.variant}
              rules={{ required: 'tidak boleh kosong' }}
            />
          </Grid>
          <Grid
            component={Divider}
            item
            flexItem
            xs={12}
            sx={{ '&.MuiGrid-item': { ml: 2, p: 2 } }}
          />
          <Grid xs={12} md={12} lg={12} item>
            <Typography>Pengaturan Pengiriman / Pengambilan</Typography>
          </Grid>
          <Grid xs={12} md={6} lg={4} item>
            <TextFieldNumber
              name="pick_time_interval"
              label="Interval Pengiriman / Pengambilan"
              disabled={disabled}
            />
          </Grid>
          <Grid xs={12} md={6} lg={4} item>
            <TextFieldNumber
              name="min_pick_time"
              label="Awal Jam Pengambilan/Pengiriman"
              disabled={disabled}
            />
          </Grid>
          <Grid xs={12} md={6} lg={4} item>
            <TextFieldNumber
              name="max_pick_time"
              label="Akhir Jam Pengambilan/Pengiriman"
              disabled={disabled}
            />
          </Grid>
        </Grid>
      </Stack>
    </Stack>
  )
}

const MemoizedFields = memo(Fields)

MemoizedFields.displayName = `${config.name}_FIELDS`

export default MemoizedFields
