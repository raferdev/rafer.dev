const spotify = {
  playlist: '37i9dQZF1DWWQRwui0ExPn',
}

const spotifyEmbed = (dark: boolean) =>
  `https://open.spotify.com/embed/playlist/${
    spotify.playlist
  }?utm_source=generator${dark ? '&theme=0' : ''}`

export { spotify, spotifyEmbed }
