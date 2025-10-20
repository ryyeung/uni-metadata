import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { getPoolData } from './index.js'

const app = express()

app.use(cors())
app.use(express.static('.'))

app.get('/api/pool', async (req, res) => {
  try {
    const poolData = await getPoolData()
    res.json(poolData)
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch pool data' })
  }
})

app.listen(3000, () => console.log('Server running at http://localhost:3000'))