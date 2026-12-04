import { readFileSync } from 'node:fs'

// Calcula o ranking de contribuidores a partir de dados externos.
// Não chama a GitHub API — dados vêm de scores.csv e reviews.csv locais.
export function calculateRanking(scoresPath, reviewsPath) {
  const scores = readFileSync(scoresPath, 'utf-8')
    .trim()
    .split('\n')
    .slice(1)
    .map((line) => {
      const [name, score] = line.split(',')
      return { name, score: Number(score) }
    })
  const reviews = readFileSync(reviewsPath, 'utf-8')
    .trim()
    .split('\n')
    .slice(1)
    .map((line) => {
      const [name, count] = line.split(',')
      return { name, reviews: Number(count) }
    })

  const combined = scores.map((s) => {
    const r = reviews.find((x) => x.name === s.name)
    return {
      name: s.name,
      score: s.score,
      reviews: r ? r.reviews : 0,
      impact: s.score + (r ? r.reviews * 0.5 : 0),
    }
  })

  combined.sort((a, b) => b.impact - a.impact)
  return combined
}
