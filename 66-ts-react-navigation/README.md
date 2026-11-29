# 66-ts-react-navigation

A React Native app (mobile/) on React Navigation and the Express API it calls (backend/), for
veoagents #356: `navigation.navigate(name)` / `push(name)` loads the screen a navigator registers
under that name (one hop: its startup fetch), and a name no navigator registers is a
`navigation_target` Unknown.

- Stack screens as `component={…}` and as a render-function child; a bottom-tab navigator's
  static `screens` config; `navigate('Account', { screen: 'Settings' })` to a nested screen.
- The screen's `navigation` prop and `useNavigation()`'s.
- `goBack()` loads nothing new.
