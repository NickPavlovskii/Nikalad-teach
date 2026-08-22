import { createSlice } from '@reduxjs/toolkit'

interface UiState {
  sidebarOpen: boolean
  mobileNavOpen: boolean
}

const initialState: UiState = {
  sidebarOpen: true,
  mobileNavOpen: false,
}

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleSidebar(state) {
      state.sidebarOpen = !state.sidebarOpen
    },
    openMobileNav(state) {
      state.mobileNavOpen = true
    },
    closeMobileNav(state) {
      state.mobileNavOpen = false
    },
    toggleMobileNav(state) {
      state.mobileNavOpen = !state.mobileNavOpen
    },
  },
})

export const { toggleSidebar, openMobileNav, closeMobileNav, toggleMobileNav } = uiSlice.actions
export const uiReducer = uiSlice.reducer
