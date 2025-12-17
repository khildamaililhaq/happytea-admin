/* eslint-disable no-unused-vars */
import AutocompleteField from '@components/AutocompleteField2'
import TextFieldNumberWithUnit from '@components/WithUnitField'
import { Grid, Stack, Typography } from '@mui/material'
import { memo, Fragment } from 'react'
import { cups, product } from '@api'
import FileInput from '@components/FileInputRounded'
import FieldCurrency from '@components/FieldCurrency'
import config from './config'
import LadingRoutesCostsTable from './LadingRoutesCostsTable'
import LadingField from './LadingField'

function Fields(props) {
  const { disabled = false } = props
  return (
    <Fragment>
      <Grid rowSpacing={4} columnSpacing={4} p={4} container>
        <Grid xs={12} md={3} lg={3} item>
          <Stack
            sx={{
              flex: 1,
              borderRadius: 3,
              height: 400,
              alignItems: 'center',
              justifyContent: 'center',
            }}
            variant="outlined"
          >
            <FileInput name="photo" />
            <Typography sx={{ px: 5, pt: 2, fontSize: 14, textAlign: 'center' }}>
              Diizinkan *.jpeg, *.jpg, *.png, *.gif ukuran maksimal 3,1 MB
            </Typography>
          </Stack>
        </Grid>
        <Grid xs={12} md={3} lg={3} item>
          <Stack>
            <Typography variant="h6" fontWeight="bold" marginBottom="24px">
              Data Varian
            </Typography>
            <Stack>
              <AutocompleteField
                name="product"
                label="Produk"
                disabled={disabled}
                api={product.index}
                searchKey="name"
                rules={{ required: 'tidak boleh kosong' }}
                getOptionLabel={(option) => option.name}
              />
            </Stack>
            <Stack
              sx={{
                marginTop: '15px',
              }}
            >
              <AutocompleteField
                marginTop={2}
                name="cup"
                label="Cup/Kemasan"
                disabled={disabled}
                api={cups.index}
                searchKey="name"
                rules={{ required: 'tidak boleh kosong' }}
                getOptionLabel={(option) => option.name}
              />
            </Stack>
            <Stack
              sx={{
                marginTop: '15px',
              }}
            >
              <TextFieldNumberWithUnit
                marginTop={2}
                name="expired_in"
                label="Kadaluarsa Pada"
                disabled={disabled}
                rules={{ required: 'tidak boleh kosong' }}
              />
            </Stack>
            <Stack
              sx={{
                marginTop: '15px',
              }}
            >
              <FieldCurrency
                marginTop={2}
                name="price"
                label="Harga Standar"
                disabled={disabled}
                rules={{ required: 'tidak boleh kosong' }}
              />
            </Stack>
            <Stack
              sx={{
                marginTop: '15px',
              }}
            >
              <LadingField />
            </Stack>
          </Stack>
        </Grid>
        <Grid xs={12} md={6} lg={6} item>
          <LadingRoutesCostsTable />
        </Grid>
      </Grid>
    </Fragment>
  )
}

const MemoizedFields = memo(Fields)

MemoizedFields.displayName = `${config.name}_FIELDS`

export default MemoizedFields
