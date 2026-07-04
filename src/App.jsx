import { useState } from 'react'
import i18 from './i18.js'
import {useTranslation} from 'react-i18next'
function App() {
  const [count, setCount] = useState(0)
  const { t } = useTranslation()

  return (
    <>
      <div className="container">
          <h1>{t("greeting")}</h1>
      </div>
    </>
  )
}

export default App
