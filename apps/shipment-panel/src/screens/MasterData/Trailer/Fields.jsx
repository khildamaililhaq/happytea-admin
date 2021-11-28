import { Grid } from '@mui/material'
import { memo, Fragment } from 'react'
import YearField from '@components/YearField'
import FieldTruckAutocomplete from '@components/FieldTruckAutocomplete'
import WithUnitField from '@components/WithUnitField'
import TextFieldAlphaNumeric from '@components/TextFieldAlphaNumeric'
import TrailerCategoriesField from './TrailerCategoriesField'
import config from './config'

function Fields(props) {
  const { disabled = false } = props
  return (
    <Fragment>
      <Grid rowSpacing={4} columnSpacing={4} p={4} container>
        <Grid xs={12} md={6} lg={4} item>
          <FieldTruckAutocomplete name="truck_id" label="Nomor Polisi Truk" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={4} item>
          <TrailerCategoriesField name="category" label="Kategori" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={4} item>
          <TextFieldAlphaNumeric name="vin" label="Nomor Buntut" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={4} item>
          <TextFieldAlphaNumeric name="code" label="Kode" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={4} item>
          <YearField name="years" label="Tahun" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={4} item>
          <WithUnitField name="capacity" label="Kapasitas Muat" unit="Unit" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={4} item>
          <WithUnitField
            name="bottom_deck_length"
            label="Panjang Bak Bawah"
            unit="cm"
            disabled={disabled}
          />
        </Grid>
        <Grid xs={12} md={6} lg={4} item>
          <WithUnitField
            name="bottom_deck_width"
            label="Lebar Bak Bawah"
            unit="cm"
            disabled={disabled}
          />
        </Grid>
        <Grid xs={12} md={6} lg={4} item>
          <WithUnitField
            name="top_deck_length"
            label="Panjang Bak Atas"
            unit="cm"
            disabled={disabled}
          />
        </Grid>
        <Grid xs={12} md={6} lg={4} item>
          <WithUnitField
            name="top_deck_width"
            label="Lebar Bak Atas"
            unit="cm"
            disabled={disabled}
          />
        </Grid>
        <Grid xs={12} md={6} lg={4} item>
          <WithUnitField name="deck_height" label="Tinggi" unit="cm" disabled={disabled} />
        </Grid>
      </Grid>
    </Fragment>
  )
}

const MemoizedFields = memo(Fields)

MemoizedFields.displayName = `${config.name}_FIELDS`

export default MemoizedFields
