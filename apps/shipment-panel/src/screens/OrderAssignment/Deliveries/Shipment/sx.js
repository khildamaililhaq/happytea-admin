import { lighten } from '@mui/material'

const sx = {
  container: {
    padding: (theme) => theme.spacing(5),
  },
  titleContainer: {
    display: 'flex',
    flex: 1,
    justifyContent: 'space-between',
    marginBottom: (theme) => theme.spacing(2),
  },
  chip: {
    color: (theme) => theme.palette.primary.main,
    backgroundColor: (theme) => lighten(theme.palette.primary.main, 0.9),
    padding: (theme) => theme.spacing(1),
    borderRadius: '6px',
    fontSize: 12,
    width: 150,
  },
  txShipmentNumber: {
    fontWeight: 'bold',
    fontSize: 20,
  },
  shipmentInformation: {
    display: 'flex',
  },
  shipmentMetaTitle: {
    fontSize: 20,
    color: '#9E9E9E',
    marginBottom: (theme) => theme.spacing(1),
  },
}

export default sx
