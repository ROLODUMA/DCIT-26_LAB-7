# Lab 7: React Native Input Components

## Q1. What is the difference between Button and Pressable? When would you choose Pressable?

`Button` is a simple, ready-made control with a platform-styled appearance and limited styling. `Pressable` gives more control over how a touchable area looks and behaves, including changing its style while it is being pressed. I would choose `Pressable` for a custom-designed button or when the interface needs pressed-state feedback.

## Q2. When would you use FlatList instead of ScrollView?

Use `FlatList` for a list of items, especially when it may become long. It renders items as needed while scrolling, which can use less memory and keep scrolling smoother. `ScrollView` renders all of its children at once, so it is better for a short screen with a small amount of content. This app uses `FlatList` for the food list and puts the other controls in `ListHeaderComponent` so there is only one scrollable list.

## Q3. Why does TextInput use onChangeText instead of onChange with event.target.value?

React Native's `TextInput` is a native component rather than a browser HTML input. Its `onChangeText` callback passes the updated text string directly, so there is no browser event object or `event.target.value` to read. That makes it straightforward to store the text in state.
