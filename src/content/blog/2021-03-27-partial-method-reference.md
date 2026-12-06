---
title: "Kotlin Partial Method References with Arrow"
description: "How to keep using method references in Kotlin scope chains when a function takes more than one parameter."
slug: "kotlin-partial-method-reference"
date: 2021-03-27T14:20:30.890Z
topic: "Kotlin"
tags: ["Kotlin"]
draft: true
---

When working with Kotlin, it is common to build chains of scope functions using method references for cleaner, more readable pipelines.

> **Note:** In Arrow-kt 0.13+, the `invoke` partial-application syntax was deprecated in favor of `partially` and `curried`. See [arrow-kt-partial-method-reference.kt](https://gist.github.com/diasandre/42db29f7c7ef1fda551e0099498f079e) for reference.

Standard Kotlin method references only work cleanly when the target function accepts a single parameter:

```kotlin
val someValue = "123"

fun saveToFirebase(list: List<Item>) = service.save(list)

list
    .filter(::checkSomeVariable)
    .also(::logItems)
    .let(::saveToFirebase)
```

Once `saveToFirebase` requires an extra parameter, you normally have to fall back to a lambda:

```kotlin
val someValue = "123"

fun saveToFirebase(list: List<Item>, value: String) = service.save(list, value)

list
    .filter(::checkSomeVariable)
    .also(::logItems)
    .let { items -> saveToFirebase(items, someValue) }
```

With `arrow-syntax` (`io.arrow-kt:arrow-syntax`), placing the piped value as the last parameter lets you partially apply the leading arguments:

```kotlin
fun saveToFirebase(value: String, list: List<Item>) = service.save(list, value)

list
    .filter(::checkSomeVariable)
    .also(::logItems)
    .let((::saveToFirebase)(someValue))
```

Keep partial application to at most two parameters—beyond that, an explicit lambda is much easier for teammates to read.
