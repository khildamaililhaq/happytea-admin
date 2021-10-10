import readImage from './readImage'

async function fromFormData(formData) {
  //
  const mapFile = async (item) => {
    const [key] = item
    let [, value] = item
    if (value && value instanceof File) {
      value = await readImage(value)
    }
    return [key, value]
  }
  //
  let data = formData
  if (formData instanceof FormData) {
    data = data?.entries?.() ?? []
    data = Object.entries(Object.fromEntries(data))
    data = await Promise.all(data.map(mapFile))
    data = Object.fromEntries(data)
  }
  return data
}

export default fromFormData
