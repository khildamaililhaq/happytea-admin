const serializer = (values) => {
  return {
    ...values,
    // ladings: values?.ladings?.map?.((lading) => lading?.id) ?? [],
    // employee_id: values?.employee?.id,
    // subdistrict_id: values?.subdistrict?.id,
  }
}

export default serializer
