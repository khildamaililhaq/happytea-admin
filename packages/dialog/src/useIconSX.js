import { useMemo } from 'react'

const useIconSX = (prefix) => {
  return useMemo(() => {
    const animation = {
      [`@keyframes ${prefix}_animate-success-line-tip`]: {
        '0%': {
          top: '1.1875em',
          left: '0.0625em',
          width: 0,
        },
        '54%': {
          top: '1.0625em',
          left: '0.125em',
          width: 0,
        },
        '70%': {
          top: '2.1875em',
          left: '-0.375em',
          width: '3.125em',
        },
        '84%': {
          top: '3em',
          left: '1.3125em',
          width: '1.0625em',
        },
        '100%': {
          top: '2.8125em',
          left: '0.8125em',
          width: '1.5625em',
        },
      },
      [`@keyframes ${prefix}_animate-success-line-long`]: {
        '0%': {
          top: '3.375em',
          right: '2.875em',
          width: 0,
        },
        '65%': {
          top: '3.375em',
          right: '2.875em',
          width: 0,
        },
        '84%': {
          top: '2.1875em',
          right: 0,
          width: '3.4375em',
        },
        '100%': {
          top: '2.375em',
          right: '0.5em',
          width: '2.9375em',
        },
      },
      [`@keyframes ${prefix}_rotate-success-circular-line`]: {
        '0%': {
          transform: 'rotate(-45deg)',
        },
        '5%': {
          transform: 'rotate(-45deg)',
        },
        '12%': {
          transform: 'rotate(-405deg)',
        },
        '100%': {
          transform: 'rotate(-405deg)',
        },
      },
      [`@keyframes ${prefix}_animate-error-x-mark`]: {
        '0%': {
          marginTop: '1.625em',
          transform: 'scale(0.4)',
          opacity: 0,
        },
        '50%': {
          marginTop: '1.625em',
          transform: 'scale(0.4)',
          opacity: 0,
        },
        '80%': {
          marginTop: '-0.375em',
          transform: 'scale(1.15)',
        },
        '100%': {
          marginTop: 0,
          transform: 'scale(1)',
          opacity: 1,
        },
      },
      [`@keyframes ${prefix}_animate-error-icon`]: {
        '0%': {
          transform: 'rotateX(100deg)',
          opacity: 0,
        },
        '100%': {
          transform: 'rotateX(0deg)',
          opacity: 1,
        },
      },
    }
    const style = {
      '&': {
        [`.${prefix}_icon`]: {
          position: 'relative',
          boxSizing: 'content-box',
          justifyContent: 'center',
          width: '5em',
          height: '5em',
          margin: '25px auto',
          border: '0.25em solid transparent',
          borderRadius: '50%',
          borderColor: '#000',
          fontFamily: 'inherit',
          lineHeight: '5em',
          cursor: 'default',
          WebkitUserSelect: 'none',
          MozUserSelect: 'none',
          MsUserSelect: 'none',
          userSelect: 'none',
          // success start
          [`&.${prefix}_success`]: {
            borderColor: '#a5dc86',
            color: '#a5dc86',
            [`& [class^=${prefix}_success-circular-line]`]: {
              position: 'absolute',
              width: '3.75em',
              height: '7.5em',
              transform: 'rotate(45deg)',
              borderRadius: '50%',
              '&[class*=left]': {
                top: '-0.4375em',
                left: '-2.0635em',
                transform: 'rotate(-45deg)',
                transformOrigin: '3.75em 3.75em',
                borderRadius: '7.5em 0 0 7.5em',
                backgroundColor: 'rgb(255, 255, 255)',
              },
              '&[class*=right]': {
                top: '-0.6875em',
                left: '1.875em',
                transform: 'rotate(-45deg)',
                transformOrigin: '0 3.75em',
                borderRadius: '0 7.5em 7.5em 0',
                backgroundColor: 'rgb(255, 255, 255)',
              },
            },
            [`& .${prefix}_success-ring`]: {
              position: 'absolute',
              zIndex: 2,
              top: '-0.25em',
              left: '-0.25em',
              boxSizing: 'content-box',
              width: '100%',
              height: '100%',
              border: '0.25em solid rgba(165, 220, 134, 0.3)',
              borderRadius: '50%',
            },
            [`& .${prefix}_success-fix`]: {
              position: 'absolute',
              zIndex: 1,
              top: '0.5em',
              left: '1.625em',
              width: '0.4375em',
              height: '5.625em',
              transform: 'rotate(-45deg)',
              backgroundColor: 'rgb(255, 255, 255)',
            },
            [`& [class^=${prefix}_success-line]`]: {
              display: 'block',
              position: 'absolute',
              zIndex: 2,
              height: '0.3125em',
              borderRadius: '0.125em',
              backgroundColor: '#a5dc86',
              '&[class*=tip]': {
                top: '2.875em',
                left: '0.8125em',
                width: '1.5625em',
                transform: 'rotate(45deg)',
              },
              '&[class*=long]': {
                top: '2.375em',
                right: '0.5em',
                width: '2.9375em',
                transform: 'rotate(-45deg)',
              },
            },
            [`&.${prefix}_animate .${prefix}_success-line-tip`]: {
              animation: `${prefix}_animate-success-line-tip 0.75s`,
            },
            [`&.${prefix}_animate .${prefix}_success-line-long`]: {
              animation: `${prefix}_animate-success-line-long 0.75s`,
            },
            [`&.${prefix}_animate .${prefix}_success-circular-line-right`]: {
              animation: `${prefix}_rotate-success-circular-line 4.25s ease-in`,
            },
          },
          //
          [`& .${prefix}_icon-content`]: {
            display: 'flex',
            alignItems: 'center',
            fontSize: '3.75em',
          },
          // error start
          [`&.${prefix}_error`]: {
            borderColor: '#f27474',
            color: '#f27474',
            display: 'flex',
            [`& .${prefix}_x-mark`]: {
              position: 'relative',
              flexGrow: 1,
            },
            [`& [class^=${prefix}_x-mark-line]`]: {
              display: 'block',
              position: 'absolute',
              top: '2.3125em',
              width: '2.9375em',
              height: '0.3125em',
              borderRadius: '0.125em',
              backgroundColor: '#f27474',
              '&[class*=left]': {
                left: '1.0625em',
                transform: 'rotate(45deg)',
              },
              '&[class*=right]': {
                right: '1em',
                transform: 'rotate(-45deg)',
              },
            },
            [`&.${prefix}_animate`]: {
              WebkitAnimation: `${prefix}_animate-error-icon 0.5s`,
              animation: `${prefix}_animate-error-icon 0.5s`,
            },
            [`&.${prefix}_animate .${prefix}_x-mark`]: {
              WebkitAnimation: `${prefix}_animate-error-x-mark 0.5s`,
              animation: `${prefix}_animate-error-x-mark 0.5s`,
            },
          },
          // warning
          [`&.${prefix}_warning`]: {
            borderColor: '#facea8',
            color: '#f8bb86',
            display: 'flex',
          },
          // info
          [`&.${prefix}_info`]: {
            borderColor: '#9de0f6',
            color: '#3fc3ee',
            display: 'flex',
          },
          // question
          [`&.${prefix}_question`]: {
            borderColor: '#c9dae1',
            color: '#87adbd',
            display: 'flex',
          },
        }, // end icon
      },
      ...animation,
    }
    return style
  }, [prefix])
}

export default useIconSX
