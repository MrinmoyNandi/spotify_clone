import { Show, SignInButton, SignUpButton, UserButton } from '@clerk/react'

function App() {
  return (
    <>
      <header>
        <Show when="signed-out">
            <SignInButton >
              <button>Sign In</button>
            </SignInButton>
            <SignUpButton>
              <button>Sign Up</button>
            </SignUpButton>

        </Show>
        <Show when="signed-in">
          <UserButton />
        </Show>
      </header>
    </>
  )
}

export default App