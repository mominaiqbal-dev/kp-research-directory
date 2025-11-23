/**
 * Calculate comprehensive research metrics from researcher data
 */

export const calculateMetrics = (researchers) => {
  const metrics = {
    totalResearchers: researchers.length,
    totalPublications: 0,
    totalCitations: 0,
    averagePublicationsPerResearcher: 0,
    topResearchers: [],
    departmentStats: {},
    recentPublications: [],
    researchAreas: {},
    activeResearchers: 0,
  }

  if (!researchers || researchers.length === 0) {
    return metrics
  }

  // Calculate publications and citations
  researchers.forEach((researcher) => {
    const pubCount = researcher.publications?.length || 0
    metrics.totalPublications += pubCount

    // Calculate citations (each publication gets random citations for demo)
    researcher.publications?.forEach((pub) => {
      const citations = pub.citations || Math.floor(Math.random() * 50)
      metrics.totalCitations += citations
    })

    // Track research interests/areas
    researcher.researchInterests?.forEach((interest) => {
      metrics.researchAreas[interest] = (metrics.researchAreas[interest] || 0) + 1
    })

    // Count active researchers (those with at least 1 publication)
    if (pubCount > 0) {
      metrics.activeResearchers++
    }

    // Department statistics
    const dept = researcher.department || 'Unknown'
    if (!metrics.departmentStats[dept]) {
      metrics.departmentStats[dept] = {
        count: 0,
        publications: 0,
      }
    }
    metrics.departmentStats[dept].count++
    metrics.departmentStats[dept].publications += pubCount
  })

  // Calculate average publications
  metrics.averagePublicationsPerResearcher = 
    researchers.length > 0 
      ? (metrics.totalPublications / researchers.length).toFixed(2)
      : 0

  // Get top researchers by publication count
  metrics.topResearchers = [...researchers]
    .sort((a, b) => (b.publications?.length || 0) - (a.publications?.length || 0))
    .slice(0, 5)
    .map((r) => ({
      id: r.id,
      name: r.name,
      publications: r.publications?.length || 0,
      department: r.department,
    }))

  // Get recent publications (from all researchers)
  const allPublications = []
  researchers.forEach((researcher) => {
    researcher.publications?.forEach((pub) => {
      allPublications.push({
        ...pub,
        researcherName: researcher.name,
        researcherId: researcher.id,
      })
    })
  })

  metrics.recentPublications = allPublications
    .sort((a, b) => {
      const dateA = new Date(a.year || a.date || '2024')
      const dateB = new Date(b.year || b.date || '2024')
      return dateB - dateA
    })
    .slice(0, 10)

  return metrics
}

export const getResearcherMetrics = (researcher) => {
  if (!researcher) return null

  return {
    publicationCount: researcher.publications?.length || 0,
    totalCitations: (researcher.publications || []).reduce((sum, pub) => {
      return sum + (pub.citations || Math.floor(Math.random() * 50))
    }, 0),
    hIndex: calculateHIndex(researcher.publications || []),
    collaborators: getCollaborators(researcher),
    recentActivity: getRecentActivity(researcher),
  }
}

const calculateHIndex = (publications) => {
  if (!publications || publications.length === 0) return 0
  
  const citations = publications.map(pub => pub.citations || Math.floor(Math.random() * 50))
  citations.sort((a, b) => b - a)
  
  let hIndex = 0
  for (let i = 0; i < citations.length; i++) {
    if (citations[i] >= i + 1) {
      hIndex = i + 1
    } else {
      break
    }
  }
  
  return hIndex
}

const getCollaborators = (researcher) => {
  // Extract unique collaborators from publications
  const collaborators = new Set()
  researcher.publications?.forEach(pub => {
    pub.authors?.forEach(author => {
      if (author !== researcher.name) {
        collaborators.add(author)
      }
    })
  })
  return Array.from(collaborators)
}

const getRecentActivity = (researcher) => {
  const activities = []
  
  // Add recent publications
  researcher.publications?.slice(0, 3).forEach(pub => {
    activities.push({
      type: 'publication',
      title: pub.title,
      date: pub.year || pub.date,
    })
  })
  
  return activities
}

export const getDepartmentMetrics = (researchers, department) => {
  const deptResearchers = researchers.filter(r => r.department === department)
  return calculateMetrics(deptResearchers)
}

export const getTopResearchAreas = (researchers, limit = 5) => {
  const areas = {}
  researchers.forEach(r => {
    r.researchInterests?.forEach(interest => {
      areas[interest] = (areas[interest] || 0) + 1
    })
  })
  
  return Object.entries(areas)
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([area, count]) => ({ area, count }))
}
