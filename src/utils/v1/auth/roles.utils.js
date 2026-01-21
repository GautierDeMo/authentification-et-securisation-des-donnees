const getRole = (email) => {
  const match = email.match(/\@(.*?)\./)
  return match[1]
}

module.exports = {
  getRole
}
