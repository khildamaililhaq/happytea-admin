import bgTruck from '@assets/bg.png'

const sx = {
  container: {
    display: 'flex',
    position: 'fixed',
    height: '100%',
    width: '100%',
    // backgroundImage: `url(${bgTruck})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
  },
  grid: {
    display: 'flex',
    flex: 1,
    alignItems: 'center',
    height: '100%',
    padding: (theme) => theme.spacing(4),
  },
  hidden: {
    display: {
      sm: 'hidden',
      xs: 'hidden',
    },
  },
  formContainer: {
    backgroundColor: '#EBEBEB',
    padding: (theme) => theme.spacing(3),
    borderRadius: (theme) => theme.spacing(2),
    position: 'relative',
    maxWidth: '385px',
    opacity: 0.8,
    minHeight: '450px',
    display: 'flex',
    alignItems: 'center',
  },
  formContainerForgotPassword: {
    backgroundColor: '#EBEBEB',
    padding: (theme) => theme.spacing(3),
    borderRadius: (theme) => theme.spacing(2),
    position: 'relative',
    maxWidth: 400,
    opacity: 0.9,
    minHeight: 240,
    display: 'flex',
    alignItems: 'flex-end',
    flexDirection: 'column',
  },
  titleWrapper: {
    height: (theme) => theme.spacing(2),
  },
  logo: {
    position: 'absolute',
    height: (theme) => theme.spacing(10),
    width: (theme) => theme.spacing(10),
    left: '50%',
    transform: 'translate(-50%)',
    top: 10,
    // backgroundColor: '#EBEBEB',
    // boxShadow: '0px 4px 4px rgba(0, 0, 0, 0.06)',
  },
  forgotPasswordContainer: {
    height: 50,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: (theme) => theme.spacing(2),
    marginBottom: (theme) => theme.spacing(2),
  },
  txForgotPassword: {
    color: (theme) => theme.palette.primary.main,
    textDecoration: 'none',
    fontWeight: 'bold',
    fontSize: {
      sm: 14,
      xs: 14,
    },
  },
  loadingButton: {
    borderRadius: '8px',
  },
  txShowPassword: {
    '& .MuiTypography-root': {
      fontSize: {
        sm: 14,
        xs: 14,
      },
    },
  },
  successViewContainer: {
    alignItems: 'center',
    textAlign: 'center',
    paddingTop: 8,
  },
}

export default sx
