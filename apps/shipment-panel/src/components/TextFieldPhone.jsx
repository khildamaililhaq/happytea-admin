import TextFieldNumber from './TextFieldNumber'

function TextFieldPhone(props) {
  return <TextFieldNumber {...props} label="No. Handphone" format="###  ###  ###  ###  ###" />
}

export default TextFieldPhone
