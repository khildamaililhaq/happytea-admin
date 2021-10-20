const toSearchParams = (data) => {
  const searchParams = new URLSearchParams()
  Object.entries(data).forEach(([key, value]) => searchParams.append(key, value))
  return searchParams
}

export default toSearchParams
