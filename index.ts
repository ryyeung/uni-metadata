import { ethers } from 'ethers'
import IUniswapV3PoolABI from '@uniswap/v3-core/artifacts/contracts/interfaces/IUniswapV3Pool.sol/IUniswapV3Pool.json' with { type: "json" }

const apiKey = process.env.INFURA_API_KEY
// function getProvider() { 
//   return new ethers.providers.InfuraProvider("mainnet", {apiKey} //switch from jsonRpcProvider for ethereum mainnet
// }

function getProvider() { 
  return new ethers.providers.JsonRpcProvider(`https://unichain-mainnet.infura.io/v3/${apiKey}`)
}

//const poolAddress = "0x8ad599c3A0ff1De082011EFDDc58f1908eb6e6D8" // Eth USDC 0.3% pool mainnet  
const poolAddress = "0x8927058918e3CFf6F55EfE45A58db1be1F069E49" // Eth USDC Unichain v3 pool mainnet  

export async function getPoolData() {
  const provider = getProvider()
  const poolContract = new ethers.Contract(
      poolAddress,
      IUniswapV3PoolABI.abi,
      provider
  )

  const [liquidity, slot0, fee] =
    await Promise.all([
      poolContract.liquidity(),
      poolContract.slot0(),
      poolContract.fee(),
    ])
  
  //get metadata from pool
  //console.log(liquidity, slot0, fee) //test print 
  
  //simple return of metadata
  // return {
  //   liquidity: liquidity.toString(),
  //   slot0: slot0,
  // }
  
  //Turn to human-readable price format
  const sqrtPriceX96 = slot0.sqrtPriceX96
  const price = (Number(sqrtPriceX96) / (2 ** 96)) ** 2 //llm generated
  const feePercentage = (fee / 10000).toFixed(2) //llm generated formula 
  
  return {
    address: poolAddress,
    fee: `${feePercentage}%`,
    price: price.toFixed(6),
    sqrtPriceX96: sqrtPriceX96.toString(),
    liquidity: liquidity.toString(),
    tick: slot0.tick,
    tickSpacing: slot0.tickSpacing,
    observationIndex: slot0.observationIndex,
    observationCardinality: slot0.observationCardinality,
    unlocked: slot0.unlocked,
  }
}