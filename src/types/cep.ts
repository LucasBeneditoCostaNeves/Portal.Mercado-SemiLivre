export type CepResult =
  | {
      found: true
      street: string
      neighborhood: string
      city: string
      state: string
    }
  | { found: false }
