import TextFieldNumber from './TextFieldNumber'

function TextFieldPhone(props) {
  return <TextFieldNumber {...props} label="No. GPS" format="###  ###  ###  ###  ###" />
}

export default TextFieldPhone
