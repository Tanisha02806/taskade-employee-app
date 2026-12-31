import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

const post = (url) => ({ query: (body) => ({ url, method: 'POST', body }) })

export const api = createApi({
  baseQuery: fetchBaseQuery({ baseUrl: '/api', headers: { 'X-Requested-With': 'taskade' } }),
  endpoints: (build) => ({
    me: build.query({ query: () => 'auth/me', keepUnusedDataFor: 0 }),
    login: build.mutation(post('auth/login')),
    logout: build.mutation(post('auth/logout')),
    forgot: build.mutation(post('auth/forgot-password')),
    verify: build.mutation(post('auth/verify-code')),
    reset: build.mutation(post('auth/reset-password')),
  }),
})

export const { useMeQuery, useLoginMutation, useLogoutMutation, useForgotMutation, useVerifyMutation, useResetMutation } = api