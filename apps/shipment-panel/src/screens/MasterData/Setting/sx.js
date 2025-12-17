const sx = {
  paperStyles: {
    display: 'flex',
    flexDirection: 'column',
    marginLeft: '30px',
    flex: 1,
    borderRadius: '16px',
    backgroundColor: 'white',
    boxShadow:
      '0px 16px 32px -4px rgba(145, 158, 171, 0.24), 0px 0px 2px rgba(145, 158, 171, 0.24)',
  },

  mapStyles: {
    backgroundColor: 'white',
    boxShadow:
      '0px 16px 32px -4px rgba(145, 158, 171, 0.24), 0px 0px 2px rgba(145, 158, 171, 0.24)',
    borderRadius: '16px',
    padding: '24px',
  },
  textPrimary: {
    fontWeight: 'bold',
  },
  listItemText: {
    marginTop: (theme) => theme.spacing(5),
    flex: 1,
  },
}

export default sx
