import GithubProvider from 'next-auth/providers/github'
import GoogleProvider from 'next-auth/providers/google'
import { NuxtAuthHandler } from '#auth'

export default NuxtAuthHandler({
    secret: process.env.AUTH_SECRET,
    providers: [
        // Usamos o @ts-expect-error porque a tipagem do Auth.js com provedores às vezes reclama, mas funciona perfeitamente
        // @ts-expect-error You need to use .default here for it to work during SSR may change in the future
        GoogleProvider.default({
            clientId: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET
        })
    ]
})