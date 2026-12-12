import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// initial values 
export type EventState = {
  isLoggedIn: boolean;
  checkedIn: boolean;
  eventStarted: boolean;
  setupDone: boolean;
  completed: boolean;
  hydrated: boolean;
};

const initialState: EventState = {
  isLoggedIn: false,
  checkedIn: false,
  eventStarted: false,
  setupDone: false,
  completed: false,
  hydrated: false,
};

// slices
const eventSlice = createSlice({
  name: 'event',
  initialState,
  reducers: {
    login: (state) => {
      state.isLoggedIn = true;
    },
    checkIn: (state) => {
      state.checkedIn = true;
    },
    startEvent: (state) => {
      state.eventStarted = true;
    },
    finishSetup: (state) => {
      state.setupDone = true;
    },
    completeEvent: (state) => {
      state.completed = true;
    },
    hydrateEvent: (_state, action: PayloadAction<Partial<EventState>>) => ({
      ...initialState,
      ...action.payload,
      hydrated: true,
    }),
    resetEvent: () => initialState,
  },
});

export const {
  login,
  checkIn,
  startEvent,
  finishSetup,
  completeEvent,
  hydrateEvent,
  resetEvent,
} = eventSlice.actions;

export default eventSlice.reducer;
