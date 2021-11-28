import TextFieldNumber from './TextFieldNumber'

function TextFieldKTP(props) {
  return <TextFieldNumber {...props} label="KTP" format="####  ####  ####  ####" />
}

export default TextFieldKTP
