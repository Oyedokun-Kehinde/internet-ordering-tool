import { SignupProvider } from './context/SignupContext'
import SignupForm from './components/SignupForm'

function App() {
  return (
    <SignupProvider>
      <SignupForm />
    </SignupProvider>
  )
}

export default App
