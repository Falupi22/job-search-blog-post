import { useEffect, useState } from 'react'
import { initializeApp } from 'firebase/app'
import { getDatabase, onValue, ref } from 'firebase/database'

const firebaseConfig = {
    apiKey: import.meta.env.VITE_API_KEY,
    authDomain: import.meta.env.VITE_AUTH_DOMAIN,
    databaseURL: import.meta.env.VITE_DATABASE_URL,
    projectId: import.meta.env.VITE_PROJECT_ID,
    storageBucket: import.meta.env.VITE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_APP_ID,
}

const isConfigured = Boolean(firebaseConfig.databaseURL && firebaseConfig.apiKey)

/** Live data from Firebase Realtime Database (read-only for visitors; enforce that in the database rules). */
const useFirebase = () => {
    const [data, setData] = useState<unknown>(null)
    const [loading, setLoading] = useState(isConfigured)
    const [error, setError] = useState<Error | null>(isConfigured ? null : new Error('Firebase is not configured'))

    useEffect(() => {
        if (!isConfigured) return
        const database = getDatabase(initializeApp(firebaseConfig))
        return onValue(
            ref(database),
            snapshot => {
                setData(snapshot.val())
                setLoading(false)
            },
            err => {
                // e.g. "The Firebase database '…' has been deactivated": the site keeps showing the bundled snapshot.
                console.warn('Live data unavailable, showing the bundled snapshot instead:', err.message)
                setError(err)
                setLoading(false)
            },
        )
    }, [])

    return { data, loading, error }
}

export default useFirebase
