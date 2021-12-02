import { useMemo, memo } from 'react'
import { Stack, MenuItem, FormControl, Select, InputBase, Typography } from '@mui/material'
import { useLocation, useHistory } from 'react-router-dom'
import qs from 'qs'

function PerPage() {
  const { replace } = useHistory()
  const { search, pathname } = useLocation()
  const { parse, stringify } = qs

  const per_page_query = useMemo(() => {
    const parsed = parse(search, { ignoreQueryPrefix: true })
    const _per_page = parsed?.per_page ?? 10
    return _per_page
  }, [parse, search])

  const handleChange = (event) => {
    const selected = event?.target?.value ?? 10
    let parsed = parse(search, { ignoreQueryPrefix: true })
    if (`${parsed.per_page}` !== `${selected}`) {
      parsed.per_page = selected
      if (`${selected}` === '10') delete parsed.per_page
      delete parsed.page
    }
    parsed = stringify(parsed, { arrayFormat: 'indices', encodeValuesOnly: true })
    replace(parsed ? `${pathname}?${parsed}` : pathname)
  }
  return (
    <Stack direction="row" sx={{ ml: 2 }} justifyContent="center" alignItems="center">
      <Typography sx={{ color: 'rgba(97, 97, 97, 1)' }}>Baris Per Halaman: </Typography>
      <FormControl sx={{ ml: 1, mt: 0.5 }} variant="outlined">
        <Select value={per_page_query} onChange={handleChange} input={<InputBase />}>
          <MenuItem value={10}>10</MenuItem>
          <MenuItem value={20}>20</MenuItem>
          <MenuItem value={50}>50</MenuItem>
        </Select>
      </FormControl>
    </Stack>
  )
}

export default memo(PerPage)
