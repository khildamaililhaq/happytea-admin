import bgTruck from '@assets/bg-truck.png'

const sx = {
  container: {
    display: 'flex',
    position: 'fixed',
    height: '100%',
    width: '100%',
    backgroundImage: `url(${bgTruck})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
  },
  grid: {
    display: 'flex',
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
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
    maxWidth: 400,
    opacity: 0.9,
    height: 396,
    display: 'flex',
    alignItems: 'flex-end',
  },
  formContainerForgotPassword: {
    backgroundColor: '#EBEBEB',
    padding: (theme) => theme.spacing(3),
    borderRadius: (theme) => theme.spacing(2),
    position: 'relative',
    maxWidth: 400,
    opacity: 0.9,
    height: 240,
    display: 'flex',
    alignItems: 'flex-end',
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
    top: -40,
    backgroundColor: '#EBEBEB',
    boxShadow: '0px 4px 4px rgba(0, 0, 0, 0.06)',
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
}

export default sx
