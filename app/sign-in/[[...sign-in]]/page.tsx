import { SignIn } from '@clerk/nextjs'
import Container from '@/components/ui/Container'

export default function Page() {
    return (
        <Container className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
            <SignIn />
        </Container>
    )
}