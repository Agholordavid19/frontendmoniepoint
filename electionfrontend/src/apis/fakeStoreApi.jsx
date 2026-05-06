import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

const BASE_URL = import.meta.env.VITE_APP_BASE_URL

export const fakeStoreApi = createApi({
    reducerPath: "fakeApi",
    baseQuery: fetchBaseQuery({ baseUrl: BASE_URL }),
    endpoints: (builder) => ({

        signup: builder.mutation({
            query: (body) => ({
                url: "/api/v1/citizens/register",
                method: "POST",
                body,
            }),
        }),

        login: builder.mutation({
            query: (body) => ({
                url: "/api/v1/citizens/login",
                method: "POST",
                body,
            }),
        }),

        logout: builder.mutation({
            query: (email) => ({
                url: `/api/v1/citizens/logout/${email}`,  // fix: was wrong URL
                method: "POST",
            }),
        }),

        update: builder.mutation({
            query: ({ email, ...body }) => ({        // fix: was (email, body) — RTK Query only passes ONE arg
                url: `/api/v1/citizens/update/${email}`,
                method: "PUT",
                body,
            }),
        }),

        getVotingId: builder.query({
            query: (email) => `/api/v1/citizens/voting-id/${email}`,
        }),

        // --- Contestant endpoints ---

        registerContestant: builder.mutation({
            query: ({ email, ...body }) => ({
                url: `/api/v1/contestants/register/${email}`,
                method: "POST",
                body,
            }),
        }),

        updateContestant: builder.mutation({
            query: ({ email, ...body }) => ({
                url: `/api/v1/contestants/update/${email}`,
                method: "PUT",
                body,
            }),
        }),

        getContestantVotes: builder.query({
            query: (email) => `/api/v1/contestants/votes/${email}`,
        }),

        deleteContestant: builder.mutation({
            query: (email) => ({
                url: `/api/v1/contestants/delete/${email}`,
                method: "DELETE",
            }),
        }),
        getContestantsByPosition: builder.query({
            query:(position) =>({
                url:`/api/v1/contestants/${position}`,
                method:"GET",
            })
        }),
        getContestantByEmail: builder.query({
            query: (email) => `/api/v1/contestants/profile/${email}`,
        }),
        castVote: builder.mutation({
            query: ({ email, ...body }) => ({
                url: `/api/v1/votes/castVotes?email=${email}`,
                method: "POST",
                body,
            }),
        }),
        getWinners: builder.query({
            query: () => "/api/v1/voting/winners",
        })


    }),
})

export const {
    useSignupMutation,
    useLoginMutation,
    useLogoutMutation,
    useUpdateMutation,
    useGetVotingIdQuery,
    useRegisterContestantMutation,
    useUpdateContestantMutation,
    useGetContestantVotesQuery,
    useDeleteContestantMutation,
    useGetContestantsByPositionQuery,
    useGetContestantByEmailQuery,
    useCastVoteMutation,
    useGetWinnersQuery
} = fakeStoreApi