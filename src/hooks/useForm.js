import { useCallback, useState } from 'react'
import { validateAll } from '../utils/validators'

/**
 * Tiny form helper.
 *   const form = useForm(initialValues, rules)
 *   rules = { field: [validatorFn, ...] }   (see utils/validators.js)
 * Errors are translation KEYS (validation.*) so they follow the language.
 */
export default function useForm(initialValues, rules) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})

  const setValue = useCallback((name, value) => {
    setValues((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => (prev[name] ? { ...prev, [name]: '' } : prev))
  }, [])

  const handleChange = useCallback(
    (event) => {
      const { name, type, value, checked } = event.target
      setValue(name, type === 'checkbox' ? checked : value)
    },
    [setValue],
  )

  const handleBlur = useCallback(
    (event) => {
      const { name } = event.target
      if (!rules[name]) return
      const result = validateAll(values, { [name]: rules[name] })
      setErrors((prev) => ({ ...prev, [name]: result[name] || '' }))
    },
    [rules, values],
  )

  const validate = useCallback(() => {
    const result = validateAll(values, rules)
    setErrors(result)
    return result
  }, [rules, values])

  const reset = useCallback(() => {
    setValues(initialValues)
    setErrors({})
  }, [initialValues])

  return { values, setValues, setValue, errors, handleChange, handleBlur, validate, reset }
}
