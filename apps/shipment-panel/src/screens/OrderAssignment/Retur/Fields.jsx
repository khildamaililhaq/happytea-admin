import { Grid } from '@mui/material'
import { memo, Fragment } from 'react'
import TextField from '@components/TextFieldNumber'
import AutocompleteField from '@components/AutocompleteField2'
import SelectField from '@components/SelectField'
import { customer, enums } from '@api'
import config from './config'

function Fields(props) {
  const { disabled = false } = props
  return (
    <Fragment>
      <Grid rowSpacing={4} columnSpacing={4} p={4} container>
        <Grid xs={12} md={6} lg={3} item>
          <AutocompleteField
            name="customer"
            label="Customer"
            disabled={disabled}
            api={customer.index}
            searchKey="name"
            rules={{ required: 'tidak boleh kosong' }}
            getOptionLabel={(option) => option.name}
          />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <SelectField name="product_variant_id" label="Variant" api={enums.variant} />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TextField name="qty" label="Jumlah" disabled={disabled} />
        </Grid>
      </Grid>
    </Fragment>
  )
}

const MemoizedFields = memo(Fields)

MemoizedFields.displayName = `${config.name}_FIELDS`

export default MemoizedFields
