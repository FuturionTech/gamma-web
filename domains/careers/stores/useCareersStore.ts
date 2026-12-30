import { defineStore } from 'pinia'

export interface JobPosition {
  id: string
  title: string
  department: string
  location: string
  job_type: string
  is_remote: boolean
  description: string
  status: string
}

export const useCareersStore = defineStore('careersStore', {
  state: () => ({
    positions: [] as JobPosition[],
    loading: false,
    error: null as string | null,
  }),

  actions: {
    async fetchPositions() {
      this.loading = true
      this.error = null
      try {
        const { query } = useGraphql()
        const data = await query<{ jobPositions: JobPosition[] }>(`
          query JobPositions {
            jobPositions {
              id title department location job_type is_remote description status
            }
          }
        `)
        this.positions = (data.jobPositions ?? []).filter(
          (p) => p.status === 'ACTIVE',
        )
      } catch {
        // Gracefully show the honest "no current openings" + Send Your Resume state
        this.positions = []
        this.error = null
      } finally {
        this.loading = false
      }
    },
  },
})
