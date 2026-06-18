export const getAssetURL = (image) => {
  // 参数一: 相对路径
  // 参数二: 当前路径的URL
  const url = '../assets/img/' + image
  return new URL(url, import.meta.url).href
}