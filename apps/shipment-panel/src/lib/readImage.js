function readImage(image) {
  return new Promise((resolve) => {
    if (image?.type) {
      const reader = new FileReader()
      reader.onload = (() => (e) => {
        resolve(e?.target?.result)
      })(image)
      reader.readAsDataURL(image)
    } else {
      resolve(image)
    }
  })
}

export default readImage
