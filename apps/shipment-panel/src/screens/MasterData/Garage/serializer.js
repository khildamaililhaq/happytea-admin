const serializer = (values) => {
  return {
    ...values,
    employee_id: values?.employee?.id,
    subdistrict_id: values?.subdistrict?.id,
  }
}

export default serializer
