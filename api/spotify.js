import { createFeed } from '../server/spotify.js'
export default createFeed(process.env.SPOTIFY_REFRESH_TOKEN)
