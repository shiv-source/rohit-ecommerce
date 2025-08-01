import http from 'http'
import { app } from './app'
import { appConfig } from './config/config'

const server = http.createServer(app)

server.listen(appConfig.PORT, () => console.log(`Server is running on port: ${appConfig.PORT}`))
