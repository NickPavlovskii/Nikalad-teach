export interface MockUser {
  name: string
  email: string
  isAnonymous: boolean
}

export const mockUser: MockUser = {
  name: 'Гость',
  email: 'anonymous@niklad.it',
  isAnonymous: true,
}
