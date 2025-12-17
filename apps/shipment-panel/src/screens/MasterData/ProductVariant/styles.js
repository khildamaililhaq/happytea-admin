const sx = {
  tableContainer: { flex: 1, overflow: 'initial', borderRadius: (theme) => theme.spacing(1) },
  table: { borderRadius: (theme) => theme.spacing(1) },
  tableHead: {
    '&': {
      backgroundColor: '#F0F1F9',
      borderTopLeftRadius: (theme) => theme.spacing(1),
      borderTopRightRadius: (theme) => theme.spacing(1),
      borderBottomRightRadius: (theme) => theme.spacing(1),
      borderBottomLeftRadius: (theme) => theme.spacing(1),
    },
    '& .MuiTableCell-root': {
      backgroundColor: 'transparent',
    },
    '& > tr': {
      borderTopRightRadius: (theme) => theme.spacing(1),
      borderTopLeftRadius: (theme) => theme.spacing(1),
      borderBottomRightRadius: (theme) => theme.spacing(1),
      borderBottomLeftRadius: (theme) => theme.spacing(1),
      '& > th:first-of-type': {
        borderTopLeftRadius: (theme) => theme.spacing(1),
        borderBottomLeftRadius: (theme) => theme.spacing(1),
      },
      '& > th:last-of-type': {
        borderTopRightRadius: (theme) => theme.spacing(1),
        borderBottomRightRadius: (theme) => theme.spacing(1),
      },
      '& > th': {
        borderBottom: '0 none',
      },
    },
  },
  cell: {
    px: 1.5,
    py: 1.5,
    minHeight: 57,
    height: 57,
    borderBottom: '1px solid rgba(0,0,0,0.0375)',
    fontWeight: 'bold',
    width: '33.33333%',
  },
}

export default sx
