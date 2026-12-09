import { useEffect, useState } from 'react'
import { profile } from './data.js'

export function useScrollProgress() {
  const [p, setP] = useState(0)
  useEffect(() => {
    const f = () => {
      const h = document.documentElement
      setP((h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)) * 100)
    }
    addEventListener('scroll', f, { passive: true })
    return () => removeEventListener('scroll', f)
  }, [])
  return p
}

export function useRotating(items, ms = 2400) {
  const [i, setI] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setI((x) => (x + 1) % items.length), ms)
    return () => clearInterval(id)
  }, [items, ms])
  return items[i]
}

export function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && e.target.classList.add('in')),
      { threshold: 0.15 }
    )
    document.querySelectorAll('.rv').forEach((el) => io.observe(el))
    return () => io.disconnect()
  })
}

export function useGithubRepos() {
  const [repos, setRepos] = useState(null)
  useEffect(() => {
    let off = false
    fetch(`https://api.github.com/users/${profile.githubUser}/repos?per_page=100&sort=updated`)
      .then((r) => (r.ok ? r.json() : []))
      .then((d) => {
        const list = d
          .filter((x) => !x.fork && !x.name.toLowerCase().endsWith('.github.io'))
          .slice(0, 9)
        if (!off && list.length) setRepos(list)
      })
      .catch(() => {})
    return () => { off = true }
  }, [])
  return repos
}
