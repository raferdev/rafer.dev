const spotify = {
  type: 'album',
  id: '51oen0oxGS1DUBZmSDhfhW',
}

const spotifyEmbed = (dark: boolean) =>
  `https://open.spotify.com/embed/${spotify.type}/${
    spotify.id
  }?utm_source=generator${dark ? '&theme=0' : ''}`

export { spotify, spotifyEmbed }
