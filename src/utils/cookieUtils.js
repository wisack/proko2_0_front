
export const getPalauteId = (token) => {
    if (!token) return 'default'
    try {
        const parts = token.split('.')
        if (parts.length === 3) {
            const base64Url = parts[1]
            const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/')
            const jsonPayload = decodeURIComponent(
                atob(base64)
                    .split('')
                    .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
                    .join('')
            )
            const payload = JSON.parse(jsonPayload)
            if (payload && payload.palauteID) {
                return payload.palauteID
            }
        }
    } catch {
        // Fall back to token
    }
    return token
}


export const getCookie = (name) => {
    if (typeof document === 'undefined') return null
    const match = document.cookie.match(new RegExp('(^|;\\s*)' + name + '=([^;]*)'))
    return match ? decodeURIComponent(match[2]) : null
}

export const setCookie = (name, value, maxAgeSeconds = 1200) => {
    if (typeof document === 'undefined') return
    document.cookie = `${name}=${encodeURIComponent(value)}; Max-Age=${maxAgeSeconds}; Path=/; SameSite=Lax`
}


export const deleteCookie = (name) => {
    if (typeof document === 'undefined') return
    document.cookie = `${name}=; Max-Age=0; Path=/; SameSite=Lax`
}

export const FEEDBACK_COOKIE_MAX_AGE = 1200 // 20 minutes (1200 seconds)
