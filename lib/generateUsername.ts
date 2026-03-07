const adjectives = [
  "Happy",
  "Silent",
  "Crazy",
  "Lucky",
  "Fast",
  "Bright",
  "Mysterious",
  "Wild",
]

const animals = [
  "Cat",
  "Fox",
  "Panda",
  "Tiger",
  "Wolf",
  "Eagle",
  "Otter",
  "Koala",
]

export function generateUsername() {
  const adj = adjectives[Math.floor(Math.random() * adjectives.length)]
  const animal = animals[Math.floor(Math.random() * animals.length)]
  const num = Math.floor(Math.random() * 1000)

  return `${adj}${animal}${num}`
}