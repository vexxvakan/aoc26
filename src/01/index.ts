import { IDS } from "./ids"

function dayOne(ids: readonly number[] = IDS){
	const count = new Map<number, number>()

	ids.toSorted().map((id) => {
    const current = count.get(id)
    return current ? count.set(id, current + 1) : count.getOrInsert(id, 1)
  })

	const entries = [...count].sort((a, b) => b[1] - a[1])
	const top = entries.slice(0, 3).map(([id]) => id)
	const bot = entries.slice(-3).map(([id]) => id)
	const mulTop = top.reduce((acc, id) => acc * id, 1)
	const mulBot = bot.reduce((acc, id) => acc * id, 1)

	console.log("Top 3: ", top, "Result: ", mulTop)
	console.log("Bottom 3: ", bot, "Result Bottom: ", mulBot)
}

export { dayOne }