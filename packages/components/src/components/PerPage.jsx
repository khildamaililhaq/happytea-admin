import { useMemo, memo } from 'react'
import { Stack, MenuItem, FormControl, Select, InputBase, Typography } from '@mui/material'
import { useLocation, useHistory } from 'react-router-dom'
import qs from 'qs'

export const perPageOptions = [10, 20, 50]

function PerPage() {
  const { replace } = useHistory()
  const { search, pathname } = useLocation()
  const { parse, stringify } = qs

  const per_page_query = useMemo(() => {
    const parsed = parse(search, { ignoreQueryPrefix: true })
    const _per_page = parsed?.per_page ?? 10
    return parseFloat(_per_page)
  }, [parse, search])

  const handleChange = (event) => {
    let selected = parseFloat(event?.target?.value)
    let parsed = parse(search, { ignoreQueryPrefix: true })
    let per_page = parseFloat(parsed?.per_page)
    selected = typeof selected === 'number' && perPageOptions.includes(selected) ? selected : 10
    per_page = typeof per_page === 'number' && perPageOptions.includes(per_page) ? per_page : 10
    if (per_page !== selected) {
      parsed.per_page = selected
      if (selected === 10) delete parsed.per_page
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
          {perPageOptions.map((_perPage) => (
            <MenuItem value={_perPage} key={_perPage}>
              {_perPage}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </Stack>
  )
}

export default memo(PerPage)
