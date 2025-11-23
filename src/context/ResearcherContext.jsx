import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { researchers as seedResearchers } from '../data/researchers'

const ResearcherContext = createContext(null)

export const ResearcherProvider = ({ children }) => {
  const [researchers, setResearchers] = useState(() => {
    try {
      const raw = localStorage.getItem('kp_research_researchers')
      if (raw) return JSON.parse(raw)
    } catch {}
    return seedResearchers
  })

  useEffect(() => {
    try {
      localStorage.setItem('kp_research_researchers', JSON.stringify(researchers))
    } catch {}
  }, [researchers])

  const addResearcher = (payload) => {
    const nextId = researchers.length ? Math.max(...researchers.map(r => Number(r.id))) + 1 : 1
    const image = payload.image || 'https://api.dicebear.com/7.x/initials/svg?seed=' + encodeURIComponent(`${payload.firstName || ''} ${payload.lastName || ''}`.trim())
    const newResearcher = {
      id: nextId,
      name: `${payload.firstName || ''} ${payload.lastName || ''}`.trim() || 'New Researcher',
      title: payload.title || 'Researcher',
      department: payload.department || '',
      university: payload.institution || '',
      email: payload.email || '',
      phone: payload.phone || '',
      bio: payload.bio || '',
      image,
      ownerEmail: payload.ownerEmail || '',
      researchInterests: (payload.researchInterests || '')
        .split(',')
        .map(s => s.trim())
        .filter(Boolean),
      education: [],
      publications: [],
    }
    setResearchers(prev => [...prev, newResearcher])
    return newResearcher
  }

  const updateResearcher = (id, updates) => {
    setResearchers(prev => prev.map(r => Number(r.id) === Number(id) ? { ...r, ...updates } : r))
  }

  const deleteResearcher = (id) => {
    setResearchers(prev => prev.filter(r => Number(r.id) !== Number(id)))
  }

  const value = useMemo(() => ({ researchers, addResearcher, updateResearcher, deleteResearcher }), [researchers])

  return (
    <ResearcherContext.Provider value={value}>
      {children}
    </ResearcherContext.Provider>
  )
}

export const useResearchers = () => {
  const ctx = useContext(ResearcherContext)
  if (!ctx) throw new Error('useResearchers must be used within ResearcherProvider')
  return ctx
}
