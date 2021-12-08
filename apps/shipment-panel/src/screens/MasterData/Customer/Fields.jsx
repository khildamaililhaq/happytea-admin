import { Grid } from '@mui/material'
import { memo, Fragment } from 'react'
import TextFieldAlphaNumeric from '@components/TextFieldAlphaNumeric'
import TextFieldAddress from '@components/TextFieldAddress'
import FieldSubDistrict from '@components/FieldSubDistrict'
import config from './config'
import PlantField from './PlantField'

function Fields(props) {
  const { disabled = false } = props
  return (
    <Fragment>
      <Grid rowSpacing={4} columnSpacing={4} p={2} container>
        <Grid xs={12} md={6} lg={3} item>
          <TextFieldAlphaNumeric name="name" label="Nama" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TextFieldAlphaNumeric name="code" label="Kode" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <FieldSubDistrict name="subdistrict_id" label="Alamat" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TextFieldAddress name="address" label="Alamat Lengkap" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={12} lg={12} item>
          <PlantField />
        </Grid>
      </Grid>
    </Fragment>
  )
}

const MemoizedFields = memo(Fields)

MemoizedFields.displayName = `${config.name}_FIELDS`

export default MemoizedFields
