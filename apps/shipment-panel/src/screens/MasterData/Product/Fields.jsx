import { Grid } from '@mui/material'
import { memo, Fragment } from 'react'
// import SwitchField from '@components/SwitchField'
// import WithUnitField from '@components/WithUnitField'
import TextFieldAlphaNumeric from '@components/TextFieldAlphaNumeric'
// import LadingCategoriesField from './LadingCategoriesField'
import config from './config'

function Fields(props) {
  const { disabled = false } = props
  return (
    <Fragment>
      <Grid rowSpacing={4} columnSpacing={4} p={4} container>
        <Grid xs={12} md={6} lg={3} item>
          <TextFieldAlphaNumeric name="name" label="Nama" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TextFieldAlphaNumeric name="code" label="Kode" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={6} item>
          <TextFieldAlphaNumeric name="tagline" label="Tagline" disabled={disabled} />
        </Grid>
        {/* <Grid xs={12} md={6} lg={3} item>
          <TextFieldAlphaNumeric name="code" label="Kode" disabled={disabled} />
        </Grid> */}
        {/* <Grid xs={12} md={6} lg={3} item>
          <LadingCategoriesField name="category" label="Kategori" disabled={disabled} />
        </Grid> */}
        {/* <Grid xs={12} md={6} lg={3} item>
          <WithUnitField name="length" label="Panjang" disabled={disabled} unit="cm" />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <WithUnitField name="width" label="Lebar" disabled={disabled} unit="cm" />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <WithUnitField name="height" label="Tinggi" disabled={disabled} unit="cm" />
        </Grid> */}
        {/* <Grid xs={12} md={6} lg={3} item>
          <SwitchField name="is_active" label="Aktif" disabled={disabled} />
        </Grid> */}
      </Grid>
    </Fragment>
  )
}

const MemoizedFields = memo(Fields)

MemoizedFields.displayName = `${config.name}_FIELDS`

export default MemoizedFields
