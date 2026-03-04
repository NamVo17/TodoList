export const getFormattedDate = (date = new Date()) => {
  const options = { weekday: 'long', month: 'long', day: 'numeric' }
  return date.toLocaleDateString('en-US', options)
}

export const formatTimeRemaining = (hours) => {
  if (hours < 1) return 'In less than 1 hour'
  if (hours === 1) return 'In 1 hour'
  return `In ${hours} hours`
}

export const getIconName = (type) => {
  const iconMap = {
    inbox: 'inbox',
    today: 'calendar_today',
    upcoming: 'event_upcoming',
    filters: 'filter_list',
    work: 'folder',
    personal: 'person',
    sideProject: 'lightbulb',
    add: 'add',
    edit: 'edit',
    delete: 'delete',
    search: 'search',
    settings: 'settings',
    notifications: 'notifications',
    calendar: 'calendar_month'
  }
  return iconMap[type] || type
}

export const getCategoryColor = (category) => {
  const colorMap = {
    'Work': 'orange',
    'Personal': 'green',
    'Side Project': 'primary',
    'Daily': 'slate'
  }
  return colorMap[category] || 'slate'
}
