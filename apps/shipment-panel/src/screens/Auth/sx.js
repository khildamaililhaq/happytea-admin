const sx = {
  grid: {
    px: 4,
    py: {
      xs: 2,
      sm: 4,
    },
    backgroundColor: (theme) => theme.palette.grey[200],
    justifyContent: {
      xs: 'center',
      sm: 'flex-start',
    },
  },
  slide_container: { display: { xs: 'none', sm: 'block' } },
  grid_container: { height: '100vh' },
  logo_container: {
    color: (theme) => theme.palette.primary.main,
    '& > svg': {
      maxWidth: {
        sm: 240,
      },
    },
  },
  form_container: {
    my: 8,
    mx: 4,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    maxWidth: '500px',
  },
  right_container: {
    display: 'flex',
    justifyContent: 'center',
  },
  form: { mt: 1, width: '100%' },
  login_button: { mt: 3, borderRadius: 6 },
  text_link: {
    color: (theme) => theme.palette.primary.main,
    textDecoration: 'none',
    justifySelf: 'flex-end',
    '&:focus': {
      outline: 'none',
      textDecoration: 'underline',
    },
    '&:hover': {
      textDecoration: 'underline',
    },
  },
  text_link_container: {
    mt: 3,
    display: 'flex',
    width: '100%',
    justifyContent: 'flex-end',
  },
  title: { mb: 2 },
  sub_title: { mb: 2, textAlign: 'justify', fontSize: 18 },
  start_adornment: { mr: 2.5, ml: 1 },
  end_adornment: { mr: 1, ml: 2.5 },
  end_adornment_button: { mr: 0, ml: 1.5 },
}

export default sx
