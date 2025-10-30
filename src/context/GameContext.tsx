"use client"

import type React from "react"
import { createContext, useContext, useState } from "react"

export interface Reward {
  id: string
  amount: number
  type: "points" | "cash"
  timestamp: Date
  status: "earned" | "spent"
  description: string
}

interface GameContextType {
  rewards: Reward[]
  addReward: (reward: Omit<Reward, "id" | "timestamp">) => void
  getRewardStats: () => { earned: number; spent: number }
}

const GameContext = createContext<GameContextType | undefined>(undefined)

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [rewards, setRewards] = useState<Reward[]>(() => {
    const saved = localStorage.getItem("rewards")
    return saved ? JSON.parse(saved) : []
  })

  const addReward = (reward: Omit<Reward, "id" | "timestamp">) => {
    const newReward: Reward = {
      ...reward,
      id: `reward_${Date.now()}`,
      timestamp: new Date(),
    }
    const updated = [newReward, ...rewards]
    setRewards(updated)
    localStorage.setItem("rewards", JSON.stringify(updated))
  }

  const getRewardStats = () => {
    return {
      earned: rewards.filter((r) => r.status === "earned").reduce((sum, r) => sum + r.amount, 0),
      spent: rewards.filter((r) => r.status === "spent").reduce((sum, r) => sum + r.amount, 0),
    }
  }

  return <GameContext.Provider value={{ rewards, addReward, getRewardStats }}>{children}</GameContext.Provider>
}

export function useGame() {
  const context = useContext(GameContext)
  if (!context) {
    throw new Error("useGame must be used within GameProvider")
  }
  return context
}
