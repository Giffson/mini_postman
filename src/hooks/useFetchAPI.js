import { useState } from 'react'
import axios from 'axios'

const useFetchAPI = () => {
  const [loading, setLoading]   = useState(false)
  const [response, setResponse] = useState(null)
  const [error, setError]       = useState(null)

  const sendRequest = async ({ url, method = 'GET', headers = {}, body, type }) => {
    let finalBody    = null
    let finalHeaders = { ...headers }

    if (method !== 'GET' && method !== 'HEAD') {
      if (type === 'json') {
        try {
          finalBody = JSON.stringify(JSON.parse(body))
          finalHeaders['Content-Type'] = 'application/json'
        } catch {
          setError('Invalid JSON body')
          return
        }
      } else if (type === 'form') {
        finalBody = new URLSearchParams(body)
        finalHeaders['Content-Type'] = 'application/x-www-form-urlencoded'
      } else if (type === 'xml') {
        finalBody = body
        finalHeaders['Content-Type'] = 'application/xml'
      }
    }

    const start = Date.now()
    try {
      setLoading(true)
      setError(null)

      const res = await axios({
        url,
        method,
        headers: finalHeaders,
        data: finalBody,
        validateStatus: () => true,
      })

      const end = Date.now()
      let sizeValue = 0
      try { sizeValue = JSON.stringify(res.data || {}).length } catch {}

      setResponse({
        success: res.status >= 200 && res.status < 300,
        statusDetails: {
          statusCode: res.status,
          status: res.statusText || 'OK',
        },
        time: end - start,
        size: (sizeValue / 1024).toFixed(2) + ' KB',
        headers: res.headers || {},
        data: res.data ?? null,
        error: null,
      })
    } catch (err) {
      const end = Date.now()
      const errMsg = err.message || 'Request failed'
      setResponse({
        success: false,
        statusDetails: {
          statusCode: err.response?.status || null,
          status: err.response?.statusText || 'Network Error',
        },
        time: end - start,
        size: '0 KB',
        headers: err.response?.headers || {},
        data: null,
        error: errMsg,
      })
      setError(errMsg)
    } finally {
      setLoading(false)
    }
  }

  return { loading, error, response, sendRequest }
}

export default useFetchAPI
