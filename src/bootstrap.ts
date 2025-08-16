import http from 'http'
import { app } from './app'
import { appConfig, isProduction } from './config/config'
import cluster from 'node:cluster'
import { availableParallelism } from 'node:os'
import process from 'node:process'

const server = http.createServer(app)

if (isProduction && cluster.isPrimary) {
    const numCPUs = availableParallelism()
    console.log(`Primary ${process.pid} is running`)

    // Fork workers.
    for (let i = 0; i < numCPUs; i++) {
        cluster.fork()
    }

    cluster.on('exit', (worker, code, signal) => {
        console.log(`worker ${worker.process.pid} died`)
    })
} else {
    server.listen(appConfig.PORT, () => console.log(`Server is running on PID: ${process.pid} & port: ${appConfig.PORT}`))
}
